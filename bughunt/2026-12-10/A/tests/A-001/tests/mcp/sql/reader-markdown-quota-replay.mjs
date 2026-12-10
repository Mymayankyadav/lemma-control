import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readerImport } from '../../../supabase/functions/reader-import/handler.ts';
import { reserveImport } from '../../../supabase/functions/reader-import/rate.ts';
import { openReaderDb } from './fixtures/reader.mjs';

const db = await openReaderDb(process.env.NOTIF_TEST_DATABASE_URL);
try {
  const {owner, project} = await db.student('quota-replay');
  await db.q("update public.settings set flags='{\"researchRuns\":true}' where user_id=$1", [owner]);
  // Model nineteen earlier arXiv imports sharing the same rolling quota.
  await db.q(`insert into public.command_receipts(user_id,operation_id,resource,result)
    select $1,gen_random_uuid(),'reader_import_quota',jsonb_build_object('slot',i) from generate_series(0,18) i`, [owner]);

  const slots = {
    async usedSlots(id, since) {
      const rows = await db.q("select result->>'slot' as slot from public.command_receipts where user_id=$1 and resource='reader_import_quota' and created_at>$2", [id, since]);
      return new Set(rows.map(row => Number(row.slot)));
    },
    async latest(id, slot) {
      const [row] = await db.q("select operation_id,created_at from public.command_receipts where user_id=$1 and resource='reader_import_quota' and result->>'slot'=$2 order by created_at desc limit 1", [id, String(slot)]);
      return row && {operationId: row.operation_id, createdAt: new Date(row.created_at).toISOString()};
    },
    async insert(id, slot, operation) {
      const rows = await db.q("insert into public.command_receipts(user_id,operation_id,resource,result) values ($1,$2,'reader_import_quota',jsonb_build_object('slot',$3::integer)) on conflict do nothing returning 1", [id, operation, slot]);
      return rows.length === 1;
    },
  };
  const b64 = object => Buffer.from(JSON.stringify(object)).toString('base64url');
  const token = b64({alg:'HS256'}) + '.' + b64({sub:owner,role:'authenticated'}) + '.local';
  // Both RPC generations can coexist while Edge and migrations roll out.
  const upgraded = await db.value("select to_regprocedure('public.life_research_import_markdown_with_quota(uuid,uuid,text,text,jsonb,uuid)') is not null as value");
  const sql = upgraded
    ? 'select public.life_research_import_markdown_with_quota($1,$2,$3,$4,$5,$6) as value'
    : 'select public.life_research_import_markdown($1,$2,$3,$4,$5,$6) as value';
  const serve = readerImport({
    verifyUser: async received => received === token ? {id:owner} : null,
    pathExists: async (_token, user, path) => user === owner && path === project,
    markdownEnabled: async () => true,
    reserve: id => reserveImport(slots, id),
    async saveMarkdown(_token, user, path, document) {
      const receipt = await db.as(null, () => db.value(
        sql,
        [user, path, document.title, document.markdown, JSON.stringify(document.sections), document.operationId],
      ), 'service_role');
      return receipt.status === 'quota_exceeded' ? null : receipt.source_id;
    },
    save: () => {throw Error('Unexpected arXiv write');},
  });
  const operation = randomUUID();
  const post = operationId => serve(new Request('http://127.0.0.1/reader-import', {
    method: 'POST', headers: {Authorization: 'Bearer ' + token},
    body: JSON.stringify({title: 'Algebra', markdown: '# Rings\nFixture.', pathId: project, operationId}),
  }));
  const first = await post(operation);
  assert.equal(first.status, 201);
  const saved = await first.json();
  assert.ok(saved.sourceId);
  const replay = await post(operation);
  assert.equal(replay.status, 201, 'the final available slot must permit recovery of its completed receipt');
  assert.deepEqual(await replay.json(), saved);
  assert.equal((await post(randomUUID())).status, 429, 'the twenty-first new document is still limited');
  assert.equal(await db.value("select count(*)::int as value from public.command_receipts where user_id=$1 and resource='reader_import_quota'", [owner]), 20);
  assert.equal(await db.value("select count(*)::int as value from public.sources where user_id=$1 and title='Algebra'", [owner]), 1);
  // Compare the separate arXiv worker's next UUID for slot 19 with the SQL writer's.
  let predicted;
  await reserveImport({
    usedSlots: async () => new Set(Array.from({length:19}, (_, i) => i)),
    latest: async () => null,
    insert: async (_owner, _slot, id) => {predicted = id; return true;},
  }, owner);
  assert.equal(await db.value("select operation_id as value from public.command_receipts where user_id=$1 and resource='reader_import_quota' and result->>'slot'='19'", [owner]), predicted);
  console.log('PASS final-slot replay, unchanged receipt, distinct operation rejected, twenty physical slots, one source');
} finally {
  await db.db.close();
}
