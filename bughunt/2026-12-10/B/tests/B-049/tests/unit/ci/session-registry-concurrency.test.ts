// @vitest-environment node
import {afterEach, expect, it, vi} from 'vitest';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.resetModules();
});

async function fixture(cold = false) {
  vi.stubEnv('GITHUB_TOKEN', 'local-fixture');
  vi.stubEnv('GITHUB_REPOSITORY', 'fixture/core');
  vi.stubEnv('GITHUB_API_URL', 'http://local.invalid');
  vi.stubEnv('GITHUB_RUN_ID', '');
  const sessions = await import('../../../scripts/ci/sessions.mjs');
  type Issue = {number: number; title: string; body: string; state: string};
  type Comment = {id: number; issue: number; body: string; user: {id: number}};
  const issues: Issue[] = cold ? [] : [
    {number: 17, title: sessions.SESSIONS_TITLE(), body: sessions.renderSessions({}), state: 'closed'},
  ];
  const comments: Comment[] = [];
  let sequence = 0;
  vi.stubGlobal('fetch', vi.fn(async (input: string, init: RequestInit) => {
    const url = new URL(input);
    expect(url.host).toBe('local.invalid');
    const path = url.pathname.replace('/repos/fixture/core', '');
    const method = init.method ?? 'GET';
    const body = init.body ? JSON.parse(String(init.body)) : {};
    if (path === '/issues') {
      if (method === 'GET') return Response.json(issues);
      if (method === 'POST') {
        const issue = {...body, number: 17 + issues.length, state: 'open'};
        issues.push(issue);
        return Response.json(issue);
      }
    }
    const match = /^\/issues\/(\d+)(\/comments)?$/.exec(path);
    if (match) {
      const issue = issues.find(row => row.number === Number(match[1]))!;
      if (!match[2]) {
        if (method === 'PATCH') Object.assign(issue, body);
        return Response.json({...issue, comments: comments.filter(row => row.issue === issue.number).length});
      }
      if (method === 'POST') {
        const ticket = {id: ++sequence, issue: issue.number, body: body.body, user: {id: 42}};
        comments.push(ticket);
        return Response.json(ticket);
      }
      if (method === 'GET') return Response.json(comments.filter(row => row.issue === issue.number));
    }
    if (path.startsWith('/issues/comments/') && method === 'DELETE') {
      const index = comments.findIndex(row => row.id === Number(path.split('/').pop()));
      if (index >= 0) comments.splice(index, 1);
      return new Response(null, {status: 204});
    }
    throw Error(method + ' ' + path);
  }));
  const save = async (snapshot: Awaited<ReturnType<typeof sessions.loadSessions>>, name: string, at = Date.now()) => {
    expect(sessions.touchSession(snapshot.map, name, at)).toBe(true);
    await sessions.saveSessions(snapshot.issue, snapshot.map);
  };
  return {sessions, save, comments};
}

it.each([
  {concurrent: false, cold: false},
  {concurrent: true, cold: false},
  {concurrent: true, cold: true},
])('preserves two independent chat numbers ($concurrent concurrent, $cold cold)', async ({concurrent, cold}) => {
  const {sessions, save, comments} = await fixture(cold);
  const actors = ['chat-11#aaaa', 'chat-22#bbbb'];
  if (concurrent) {
    const snapshots = await Promise.all(actors.map(() => sessions.loadSessions()));
    await Promise.all(actors.map((name, i) => save(snapshots[i], name)));
  } else {
    for (const name of actors) await save(await sessions.loadSessions(), name);
  }
  const current = await sessions.loadSessions();
  expect(Object.keys(current.map).sort()).toEqual(['chat-11', 'chat-22']);
  expect(current.map['chat-11'].tag).toBe('aaaa');
  expect(current.map['chat-22'].tag).toBe('bbbb');
  expect(comments).toEqual([]);
});

it('retains a newer timestamp when two reads of one session acknowledge in reverse order', async () => {
  const {sessions, save} = await fixture();
  const [one, two] = await Promise.all([sessions.loadSessions(), sessions.loadSessions()]);
  const newer = Date.now() - 1000;
  await save(two, 'chat-11#aaaa', newer);
  await save(one, 'chat-11#aaaa', newer - 2000);
  const {map} = await sessions.loadSessions();
  expect(map['chat-11'].seen).toBe(new Date(newer).toISOString());
});

it('refreshes the caller snapshot before a second save from the same sweep', async () => {
  const {sessions, save} = await fixture();
  const [first, second] = await Promise.all([sessions.loadSessions(), sessions.loadSessions()]);
  await save(first, 'chat-11#aaaa');
  await save(second, 'chat-22#bbbb');
  await save(first, 'chat-33#cccc');
  const {map} = await sessions.loadSessions();
  expect(Object.keys(map).sort()).toEqual(['chat-11', 'chat-22', 'chat-33']);
  expect(first.map).toEqual(map);
  expect(sessions.parseSessions(first.issue.body)).toEqual(map);
});
