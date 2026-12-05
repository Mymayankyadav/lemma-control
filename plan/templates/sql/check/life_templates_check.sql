-- Assertions for templates/sql/life_01_access.sql and life_08_browser.sql (run after supabase_mock.sql).
\set ON_ERROR_STOP on
insert into auth.users values ('11111111-1111-1111-1111-111111111111'), ('22222222-2222-2222-2222-222222222222');
insert into public.life_clients (id, user_id, oauth_client_id, display_name)
  values ('aaaaaaaa-0000-0000-0000-000000000001','11111111-1111-1111-1111-111111111111','claude-ai','Claude');
insert into public.life_grants (user_id, client_id, kind, scopes, created_via, expires_at, call_budget)
  values ('11111111-1111-1111-1111-111111111111','aaaaaaaa-0000-0000-0000-000000000001','standing',
          array['life.context','life.browser'],'consent', now() + interval '90 days', 1000);

-- 1. An owner link cannot carry life.browser
do $$ begin
  insert into public.life_grants (user_id, token_hash, kind, scopes, created_via, expires_at, call_budget)
    values ('11111111-1111-1111-1111-111111111111', decode(repeat('ab',32),'hex'),'standing', array['life.browser'],'owner_link', now()+interval '1 day', 10);
  raise exception 'FAIL 1';
exception when check_violation then raise notice 'ok 1: owner link cannot join browser sessions'; end $$;

-- 2. A session grant longer than 60 minutes is refused
do $$ begin
  insert into public.life_grants (user_id, client_id, kind, scopes, created_via, expires_at, call_budget)
    values ('11111111-1111-1111-1111-111111111111','aaaaaaaa-0000-0000-0000-000000000001','session', array['life.web.read'],'phone_approval', now()+interval '2 hours', 10);
  raise exception 'FAIL 2';
exception when check_violation then raise notice 'ok 2: session grants are capped at 60 minutes'; end $$;

-- 3. Fixed classes cannot be loosened, even by direct insert
do $$ begin
  insert into public.life_site_rules (user_id, target, class, decision, scope, made_on)
    values ('11111111-1111-1111-1111-111111111111','amazon.in','payment','allow','all','web');
  raise exception 'FAIL 3';
exception when check_violation then raise notice 'ok 3: payment cannot be allow'; end $$;
do $$ begin
  insert into public.life_site_rules (user_id, target, class, decision, scope, made_on)
    values ('11111111-1111-1111-1111-111111111111','gmail.com','send','allow','all','web');
  raise exception 'FAIL 3b';
exception when check_violation then raise notice 'ok 3b: send cannot be allow'; end $$;

-- 4. An order step can never be recorded as carried out by the AI
insert into public.life_browser_sessions (id, user_id, kind, task, device_key, epoch, ends_at)
  values ('bbbbbbbb-0000-0000-0000-000000000001','11111111-1111-1111-1111-111111111111','drive','Compare kettle prices','dk_test',1, now()+interval '30 minutes');
do $$ begin
  insert into public.life_browser_steps (session_id, seq, user_id, step, class, decision, rule_source)
    values ('bbbbbbbb-0000-0000-0000-000000000001',1,'11111111-1111-1111-1111-111111111111','{"click":"e9"}','order','approved','site');
  raise exception 'FAIL 4';
exception when check_violation then raise notice 'ok 4: order step cannot be approved'; end $$;
insert into public.life_browser_steps (session_id, seq, user_id, step, class, decision, rule_source)
  values ('bbbbbbbb-0000-0000-0000-000000000001',1,'11111111-1111-1111-1111-111111111111','{"click":"e9"}','order','handed','fixed');

-- 5. As the owner: reads own rows, cannot write directly, can only tighten through the function
set role authenticated;
select set_config('request.jwt.claims', '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}', false);
do $$ begin
  if (select count(*) from public.life_grants) <> 1 then raise exception 'FAIL 5a'; end if;
  raise notice 'ok 5a: owner reads own grants';
end $$;
do $$ begin
  insert into public.life_site_rules (user_id, target, class, decision, scope, made_on)
    values ('11111111-1111-1111-1111-111111111111','amazon.in','cart','allow','all','web');
  raise exception 'FAIL 5b';
exception when insufficient_privilege then raise notice 'ok 5b: no direct writes'; end $$;
select public.life_rules_tighten('amazon.in','cart','ask') is not null as tightened;
select public.life_rules_tighten('amazon.in','cart','block') is not null as tightened_more;
do $$ begin
  perform public.life_rules_tighten('amazon.in','cart','allow');
  raise exception 'FAIL 5c';
exception when insufficient_privilege then raise notice 'ok 5c: loosening refused off the phone'; end $$;

-- 6. An OAuth client token sees nothing and cannot stop or change anything
select set_config('request.jwt.claims', '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated","client_id":"claude-ai"}', false);
do $$ begin
  if (select count(*) from public.life_grants) <> 0 or (select count(*) from public.life_site_rules) <> 0 then raise exception 'FAIL 6a'; end if;
  raise notice 'ok 6a: OAuth-client token reads no life rows';
end $$;
do $$ begin
  perform public.life_rules_tighten('amazon.in','post','block');
  raise exception 'FAIL 6b';
exception when insufficient_privilege then raise notice 'ok 6b: OAuth client cannot touch rules'; end $$;

-- 7. Another owner sees nothing of the first
select set_config('request.jwt.claims', '{"sub":"22222222-2222-2222-2222-222222222222","role":"authenticated"}', false);
do $$ begin
  if (select count(*) from public.life_browser_steps) <> 0 then raise exception 'FAIL 7'; end if;
  raise notice 'ok 7: owner isolation';
end $$;

-- 8. Stop all: grants revoked, sessions ended, epoch bumped, in one call
select set_config('request.jwt.claims', '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}', false);
select public.life_stop_all() ->> 'sessions_ended' as sessions_ended;
reset role;
do $$ begin
  if exists (select 1 from public.life_grants where revoked_at is null) then raise exception 'FAIL 8a'; end if;
  if exists (select 1 from public.life_browser_sessions where state <> 'ended') then raise exception 'FAIL 8b'; end if;
  if (select epoch from public.life_policy) < 2 then raise exception 'FAIL 8c'; end if;
  raise notice 'ok 8: stop all';
end $$;
