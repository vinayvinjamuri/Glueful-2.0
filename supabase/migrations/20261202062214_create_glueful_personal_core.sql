create extension if not exists pgcrypto;

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  company text not null default '',
  role text not null default '',
  date date not null default current_date,
  status text not null default 'applied',
  link text not null default '',
  jd text not null default '',
  resume_id text,
  resume_name text,
  resume_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists applications_user_date_idx on public.applications(user_id, date desc);
alter table public.applications enable row level security;
create policy "Users can read their own applications" on public.applications for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users can insert their own applications" on public.applications for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users can update their own applications" on public.applications for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users can delete their own applications" on public.applications for delete to authenticated using ((select auth.uid()) = user_id);

create table if not exists public.job_listings (
  id uuid primary key default gen_random_uuid(),
  provider text not null default 'manual',
  external_job_id text,
  title text not null default '',
  company text not null default '',
  company_domain text,
  company_logo_url text,
  location text not null default '',
  work_mode text,
  employment text,
  experience text,
  posted_at timestamptz,
  is_active boolean not null default true,
  expires_at timestamptz,
  salary text,
  description text,
  skills jsonb not null default '[]'::jsonb,
  responsibilities jsonb not null default '[]'::jsonb,
  requirements jsonb not null default '[]'::jsonb,
  qualifications jsonb not null default '[]'::jsonb,
  preferred_qualifications jsonb not null default '[]'::jsonb,
  benefits jsonb not null default '[]'::jsonb,
  education text,
  department text,
  industry text,
  role_family text,
  role_subfamily text,
  seniority_level integer,
  seniority_label text,
  min_experience_years numeric,
  max_experience_years numeric,
  experience_confidence numeric,
  required_skills jsonb not null default '[]'::jsonb,
  preferred_skills jsonb not null default '[]'::jsonb,
  intelligence_version text,
  source_listing_url text,
  apply_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint job_listings_provider_external_unique unique(provider, external_job_id)
);
create index if not exists job_listings_active_posted_idx on public.job_listings(is_active, posted_at desc nulls last);
create index if not exists job_listings_title_company_idx on public.job_listings using gin (to_tsvector('simple', coalesce(title,'') || ' ' || coalesce(company,'') || ' ' || coalesce(location,'')));
alter table public.job_listings enable row level security;
create policy "Authenticated users can read active job listings" on public.job_listings for select to authenticated using (is_active = true);

create table if not exists public.job_intelligence (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.job_listings(id) on delete cascade,
  role_family text,
  role_subfamily text,
  seniority_level integer,
  seniority_label text,
  min_experience_years numeric,
  max_experience_years numeric,
  experience_confidence numeric,
  required_skills jsonb not null default '[]'::jsonb,
  preferred_skills jsonb not null default '[]'::jsonb,
  intelligence_version text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint job_intelligence_job_id_unique unique(job_id)
);
alter table public.job_intelligence enable row level security;
create policy "Authenticated users can read job intelligence" on public.job_intelligence for select to authenticated using (exists (select 1 from public.job_listings j where j.id = job_id and j.is_active = true));

create or replace function public.search_jobs(search_text text, result_limit integer default 60, result_offset integer default 0)
returns setof public.job_listings
language sql stable set search_path = ''
as $$
  select j.* from public.job_listings as j
  where j.is_active = true
    and (coalesce(search_text, '') = ''
      or j.title ilike '%' || search_text || '%'
      or j.company ilike '%' || search_text || '%'
      or j.location ilike '%' || search_text || '%'
      or coalesce(j.description, '') ilike '%' || search_text || '%')
  order by j.posted_at desc nulls last, j.created_at desc
  limit greatest(1, least(coalesce(result_limit, 60), 100))
  offset greatest(coalesce(result_offset, 0), 0);
$$;
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.applications to authenticated;
grant select on public.job_listings, public.job_intelligence to authenticated;
grant execute on function public.search_jobs(text, integer, integer) to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('candidate-resumes', 'candidate-resumes', false, 15728640, array['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do update set public = false, file_size_limit = 15728640;
create policy "Users can read own candidate resumes" on storage.objects for select to authenticated using (bucket_id = 'candidate-resumes' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "Users can upload own candidate resumes" on storage.objects for insert to authenticated with check (bucket_id = 'candidate-resumes' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "Users can update own candidate resumes" on storage.objects for update to authenticated using (bucket_id = 'candidate-resumes' and (storage.foldername(name))[1] = (select auth.uid())::text) with check (bucket_id = 'candidate-resumes' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "Users can delete own candidate resumes" on storage.objects for delete to authenticated using (bucket_id = 'candidate-resumes' and (storage.foldername(name))[1] = (select auth.uid())::text);
