-- Apply in the Supabase SQL editor before enabling production traffic.
create table if not exists public.project_briefs (
 id uuid primary key, name text not null, mobile text not null, email text, consent boolean not null default false, consent_at timestamptz,
 answers jsonb not null default '{}'::jsonb, score int not null check(score between 0 and 100), classification text not null check(classification in ('Hot','Warm','Nurture')),
 flags text[] not null default '{}', crm_stage text not null default 'New', follow_up date, notes text, auto_score int, score_override_reason text, manage_token_hash text unique,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.share_links (id uuid primary key default gen_random_uuid(), project_brief_id uuid not null references public.project_briefs(id) on delete cascade, token_hash text unique not null, created_at timestamptz not null default now(), expires_at timestamptz, revoked_at timestamptz);
create table if not exists public.activities (id uuid primary key default gen_random_uuid(), project_brief_id uuid not null references public.project_briefs(id) on delete cascade, actor_type text not null, action_type text not null, metadata jsonb default '{}'::jsonb, created_at timestamptz not null default now());
create table if not exists public.uploads (id uuid primary key default gen_random_uuid(), project_brief_id uuid not null references public.project_briefs(id) on delete cascade, storage_path text unique not null, original_filename text, mime_type text not null, size_bytes bigint not null, created_at timestamptz not null default now());
create table if not exists public.admin_users (id uuid primary key default gen_random_uuid(), auth_id uuid unique not null references auth.users(id) on delete cascade, created_at timestamptz not null default now());
create table if not exists public.app_settings (id boolean primary key default true check(id), budget_bands jsonb not null default '["Under ₹25 lakh","₹25–50 lakh","₹50 lakh–₹1 crore","Above ₹1 crore","I need help understanding the budget"]'::jsonb);
alter table public.project_briefs enable row level security; alter table public.share_links enable row level security; alter table public.activities enable row level security;
-- No public policies: browser visitors use only server routes; staff access is added through server-authorised routes.
insert into storage.buckets (id,name,public) values ('inspiration','inspiration',false) on conflict (id) do nothing;
