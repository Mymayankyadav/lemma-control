-- Proposed for lemma: supabase/migrations/<timestamp>_life_01_access.sql (item OS-L6, migration L1).
-- A skeleton for an agent to finish, following Money's N296 patterns: owner-only RLS, browser writes revoked,
-- OAuth-client tokens refused at the table, writes only through security definer command functions.
-- Checked on a local Postgres 16 with a Supabase-like auth mock; review before use.

create schema if not exists lemma_life;

-- Same check Money uses: tokens issued by Supabase's OAuth server carry a client_id claim.
create function public.life_has_oauth_client() returns boolean
language sql stable security invoker set search_path = '' as $$
  select (coalesce(nullif(pg_catalog.current_setting('request.jwt.claim',true),''),
    nullif(pg_catalog.current_setting('request.jwt.claims',true),''),'{}')::jsonb ->> 'client_id') is not null;
$$;
revoke all on function public.life_has_oauth_client() from public, anon, authenticated, service_role;
grant execute on function public.life_has_oauth_client() to authenticated;

-- AI clients, one row per OAuth client the owner approved on /oauth/consent.
create table public.life_clients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  oauth_client_id text not null check (char_length(oauth_client_id) between 1 and 200),
  display_name text not null check (char_length(btrim(display_name)) between 1 and 80),
  status text not null default 'active' check (status in ('active','suspended','revoked')),
  first_seen_at timestamptz not null default now(),
  last_used_at timestamptz,
  version integer not null default 1 check (version > 0),
  unique (user_id, oauth_client_id),
  unique (user_id, id)
);

-- What a client may do. Standing grants come from consent (or an owner link); session grants from the phone.
create table public.life_grants (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  client_id uuid,
  token_hash bytea check (token_hash is null or octet_length(token_hash) = 32),
  kind text not null check (kind in ('standing','session')),
  scopes text[] not null check (
    cardinality(scopes) between 1 and 14
    and scopes <@ array['life.context','life.activity.read','life.mail.index','life.mail.body','life.memory.read',
      'life.memory.propose','life.collections.read','life.web.read','life.public.read','life.api.read','life.propose',
      'life.health.read','life.usage.read','life.browser']::text[]),
  sources text[] not null default '{}' check (cardinality(sources) <= 12),
  purposes text[] not null default '{}' check (cardinality(purposes) <= 4),
  requires_phone boolean not null default false,
  device_key text,
  created_via text not null check (created_via in ('consent','owner_link','phone_approval')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  call_budget integer not null check (call_budget between 1 and 5000),
  calls_used integer not null default 0 check (calls_used >= 0),
  revoked_at timestamptz,
  version integer not null default 1 check (version > 0),
  foreign key (user_id, client_id) references public.life_clients(user_id, id) on delete cascade,
  -- exactly one way to identify the caller
  check ((client_id is null) <> (token_hash is null)),
  -- expiry bounds: consent 180 days, owner links 30 days, phone sessions 60 minutes
  check (created_via <> 'consent' or expires_at <= created_at + interval '180 days'),
  check (created_via <> 'owner_link' or expires_at <= created_at + interval '30 days'),
  check (kind <> 'session' or (created_via = 'phone_approval' and expires_at <= created_at + interval '60 minutes')),
  -- owner links (clients without OAuth) are read-only and can never join a browser session
  check (token_hash is null or (kind = 'standing' and not requires_phone and not ('life.browser' = any (scopes))
    and not ('life.mail.body' = any (scopes))))
);
create index life_grants_active on public.life_grants (user_id, client_id) where revoked_at is null;

-- The audit behind "What it saw" (180-day retention by a scheduled purge).
create table public.life_grant_uses (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  grant_id uuid references public.life_grants(id) on delete set null,
  at timestamptz not null default now(),
  tool text not null check (tool in ('life_context','life_search','life_get','lookup','browser_read','browser_act','propose','access')),
  source text check (char_length(source) <= 32),
  action text check (char_length(action) <= 32),
  arguments_sha256 bytea not null check (octet_length(arguments_sha256) = 32),
  result_sha256 bytea check (octet_length(result_sha256) = 32),
  summary text not null check (char_length(summary) <= 200),
  decision text not null check (decision in ('served','blocked','pending')),
  reason text check (char_length(reason) <= 120),
  items integer check (items >= 0),
  bytes integer check (bytes >= 0),
  redactions integer not null default 0 check (redactions >= 0),
  flags text[] not null default '{}',
  elapsed_ms integer check (elapsed_ms >= 0),
  device_id text
);
create index life_grant_uses_recent on public.life_grant_uses (user_id, at desc);

-- Approvals on the phone for lookup windows and Watch/Drive requests.
create table public.life_access_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  client_id uuid not null,
  kind text not null check (kind in ('lookup','watch','drive')),
  sources text[] not null default '{}' check (cardinality(sources) <= 6),
  minutes integer check (minutes in (15,30,60)),
  purpose_untrusted text not null check (char_length(purpose_untrusted) between 1 and 200),
  status text not null default 'pending' check (status in ('pending','allowed','denied','expired')),
  decided_via text check (decided_via in ('phone','app')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '10 minutes',
  decided_at timestamptz,
  foreign key (user_id, client_id) references public.life_clients(user_id, id) on delete cascade,
  check (expires_at <= created_at + interval '10 minutes'),
  check ((status = 'pending') = (decided_at is null) or status = 'expired')
);

-- One row per owner. Bumping epoch is the kill switch the phone checks before every step.
create table public.life_policy (
  user_id uuid primary key references auth.users(id) on delete cascade,
  epoch bigint not null default 1 check (epoch > 0),
  ai_paused boolean not null default false,
  session_max_minutes integer not null default 60 check (session_max_minutes between 15 and 60),
  pause_rules jsonb not null default '{}'::jsonb check (pg_column_size(pause_rules) <= 2048),
  updated_at timestamptz not null default now()
);

-- Row level security: the owner reads; OAuth-client tokens read nothing; nobody writes directly.
do $$
declare t text;
begin
  foreach t in array array['life_clients','life_grants','life_grant_uses','life_access_requests','life_policy'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke insert, update, delete, truncate on public.%I from anon, authenticated', t);
    execute format('revoke all on public.%I from anon', t);
    execute format($p$create policy %I on public.%I for select to authenticated
      using (user_id = (select auth.uid()) and not public.life_has_oauth_client())$p$, t || '_owner_read', t);
  end loop;
end $$;

-- Stop all AI access: one transaction. Later migrations (L2, L8) replace this function compatibly to also
-- cancel device commands and end browser sessions. The push function sends FCM `stop` when epoch changes.
create function public.life_stop_all() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  n_grants integer;
  new_epoch bigint;
begin
  if uid is null or public.life_has_oauth_client() then
    raise exception 'owner session required' using errcode = '42501';
  end if;
  update public.life_grants set revoked_at = now(), version = version + 1
    where user_id = uid and revoked_at is null;
  get diagnostics n_grants = row_count;
  update public.life_access_requests set status = 'expired'
    where user_id = uid and status = 'pending';
  insert into public.life_policy as p (user_id, epoch, ai_paused) values (uid, 2, true)
    on conflict (user_id) do update set epoch = p.epoch + 1, ai_paused = true, updated_at = now()
    returning p.epoch into new_epoch;
  return jsonb_build_object('grants_revoked', n_grants, 'epoch', new_epoch, 'at', now());
end $$;
revoke all on function public.life_stop_all() from public, anon, authenticated, service_role;
grant execute on function public.life_stop_all() to authenticated;
