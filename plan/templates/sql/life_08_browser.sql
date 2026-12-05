-- Proposed for lemma: supabase/migrations/<timestamp>_life_08_browser.sql (item OS-L17, migration L8).
-- Needs L1 (life_01_access) and L2 (device keys and commands; only the parts used here are assumed).
-- Site rules are owner-only and the phone is their real home: it accepts a looser rule only when the row carries
-- this phone's Keystore signature. Rows written from the web can only make rules stricter.

create table public.life_site_groups (
  id text not null check (id ~ '^[a-z][a-z0-9-]{1,39}$'),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 40),
  sites text[] not null default '{}' check (cardinality(sites) <= 500),
  builtin boolean not null default false,
  version integer not null default 1 check (version > 0),
  primary key (user_id, id)
);

create table public.life_site_rules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  target text not null check (target ~ '^([a-z0-9-]+\.)+[a-z]{2,}$' or target ~ '^group:[a-z][a-z0-9-]{1,39}$'),
  class text not null check (class in ('read','navigate','navigate.outside','tabs','view','ui','type.search','type.other',
    'submit','cart','post','send','account.create','account.change','delete','upload','download','order','payment',
    'credentials','external','permissions','storage')),
  decision text not null check (decision in ('allow','ask','block','hand')),
  scope text not null check (scope in ('all','session')),
  session_id uuid,
  made_on text not null check (made_on in ('phone','web')),
  device_signature bytea,
  version integer not null default 1 check (version > 0),
  updated_at timestamptz not null default now(),
  -- fixed classes can be stored only with their fixed decision
  check (class not in ('payment','credentials') or decision = 'hand'),
  check (class not in ('external','permissions','storage') or decision = 'block'),
  check (class <> 'order' or decision in ('hand','block')),
  check (class not in ('send','account.create') or decision in ('ask','block')),
  check ((scope = 'session') = (session_id is not null)),
  check ((made_on = 'phone') = (device_signature is not null))
);
create unique index life_site_rules_one on public.life_site_rules (user_id, target, class, coalesce(session_id, '00000000-0000-0000-0000-000000000000'::uuid));

create table public.life_browser_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('watch','drive','lookup')),
  client_id uuid,
  attach_code_hash bytea check (attach_code_hash is null or octet_length(attach_code_hash) = 32),
  attach_expires_at timestamptz,
  task text not null check (char_length(btrim(task)) between 1 and 200),
  preset text not null default 'research' check (preset in ('research','shopping','errands','custom')),
  overrides jsonb not null default '{}'::jsonb check (pg_column_size(overrides) <= 4096),
  allow_history boolean not null default false,
  tabs_max integer not null default 8 check (tabs_max between 1 and 8),
  step_budget integer not null default 300 check (step_budget between 1 and 1000),
  steps_used integer not null default 0 check (steps_used >= 0),
  device_key text not null,
  epoch bigint not null,
  state text not null default 'waiting_for_chat'
    check (state in ('waiting_for_chat','active','paused','handed_over','ended')),
  pause_reason text check (pause_reason in ('owner_touch','left_browser','locked','approval','hand_over','idle','stop','expired')),
  started_at timestamptz not null default now(),
  ends_at timestamptz not null,
  foreign key (user_id, client_id) references public.life_clients(user_id, id),
  check (ends_at <= started_at + interval '60 minutes' or kind = 'watch'),
  check (attach_expires_at is null or attach_expires_at <= started_at + interval '5 minutes' or state <> 'waiting_for_chat')
);
create index life_browser_sessions_live on public.life_browser_sessions (user_id) where state <> 'ended';

-- What browser_read(next) drains; purged after one day.
create table public.life_browser_events (
  session_id uuid not null references public.life_browser_sessions(id) on delete cascade,
  seq bigint not null check (seq > 0),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('started','page','owner_message','approval','handover_done','paused','resumed','ended')),
  payload jsonb not null default '{}'::jsonb check (pg_column_size(payload) <= 8192),
  created_at timestamptz not null default now(),
  primary key (session_id, seq)
);

-- The audit of every step (180 days). No page text; typed text in sensitive fields is never stored.
create table public.life_browser_steps (
  session_id uuid not null references public.life_browser_sessions(id) on delete cascade,
  seq integer not null check (seq > 0),
  user_id uuid not null references auth.users(id) on delete cascade,
  at timestamptz not null default now(),
  step jsonb not null check (pg_column_size(step) <= 2048),
  class text not null,
  decision text not null check (decision in ('allowed','approved','declined','blocked','handed','refused')),
  rule_source text not null check (rule_source in ('session','site','group','default','fixed')),
  url_before text check (char_length(url_before) <= 2048),
  url_after text check (char_length(url_after) <= 2048),
  requests_held integer not null default 0 check (requests_held >= 0),
  requests_blocked integer not null default 0 check (requests_blocked >= 0),
  elapsed_ms integer check (elapsed_ms >= 0),
  primary key (session_id, seq),
  -- invariant I1/I2 as data: an order, payment or credential step can never have been carried out by the AI
  check (not (class in ('order','payment','credentials') and decision in ('allowed','approved'))),
  -- external apps, permissions and storage are never anything but blocked or refused
  check (class not in ('external','permissions','storage') or decision in ('blocked','refused'))
);

do $$
declare t text;
begin
  foreach t in array array['life_site_groups','life_site_rules','life_browser_sessions','life_browser_events','life_browser_steps'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke insert, update, delete, truncate on public.%I from anon, authenticated', t);
    execute format('revoke all on public.%I from anon', t);
    execute format($p$create policy %I on public.%I for select to authenticated
      using (user_id = (select auth.uid()) and not public.life_has_oauth_client())$p$, t || '_owner_read', t);
  end loop;
end $$;

-- Owner rule changes from the web app: only tightening is accepted here. Rows made on the phone arrive
-- through life_device_command with the phone's signature; the phone verifies its own signatures.
create function public.life_rules_tighten(p_target text, p_class text, p_decision text, p_session uuid default null)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  rank_new integer := array_position(array['allow','ask','hand','block'], p_decision);
  current_decision text;
  rid uuid;
begin
  if uid is null or public.life_has_oauth_client() then
    raise exception 'owner session required' using errcode = '42501';
  end if;
  if rank_new is null then raise exception 'unknown decision' using errcode = '22023'; end if;
  select decision into current_decision from public.life_site_rules
    where user_id = uid and target = p_target and class = p_class and session_id is not distinct from p_session;
  if current_decision is not null
     and rank_new < array_position(array['allow','ask','hand','block'], current_decision) then
    raise exception 'looser rules are changed on your phone' using errcode = '42501';
  end if;
  insert into public.life_site_rules (user_id, target, class, decision, scope, session_id, made_on)
    values (uid, p_target, p_class, p_decision, case when p_session is null then 'all' else 'session' end, p_session, 'web')
  on conflict (user_id, target, class, coalesce(session_id, '00000000-0000-0000-0000-000000000000'::uuid))
    do update set decision = excluded.decision, made_on = 'web', device_signature = null,
      version = public.life_site_rules.version + 1, updated_at = now()
  returning id into rid;
  return rid;
end $$;
revoke all on function public.life_rules_tighten(text,text,text,uuid) from public, anon, authenticated, service_role;
grant execute on function public.life_rules_tighten(text,text,text,uuid) to authenticated;

-- Replaces function: life_stop_all (compatible; same signature and keys, plus sessions_ended).
create or replace function public.life_stop_all() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  n_grants integer;
  n_sessions integer;
  new_epoch bigint;
begin
  if uid is null or public.life_has_oauth_client() then
    raise exception 'owner session required' using errcode = '42501';
  end if;
  update public.life_grants set revoked_at = now(), version = version + 1
    where user_id = uid and revoked_at is null;
  get diagnostics n_grants = row_count;
  update public.life_access_requests set status = 'expired' where user_id = uid and status = 'pending';
  update public.life_browser_sessions set state = 'ended', pause_reason = 'stop'
    where user_id = uid and state <> 'ended';
  get diagnostics n_sessions = row_count;
  insert into public.life_policy as p (user_id, epoch, ai_paused) values (uid, 2, true)
    on conflict (user_id) do update set epoch = p.epoch + 1, ai_paused = true, updated_at = now()
    returning p.epoch into new_epoch;
  return jsonb_build_object('grants_revoked', n_grants, 'sessions_ended', n_sessions, 'epoch', new_epoch, 'at', now());
end $$;
