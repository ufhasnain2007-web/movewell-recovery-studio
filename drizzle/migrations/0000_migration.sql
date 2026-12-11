create type public.app_role as enum ('doctor', 'patient');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  doctor_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read own roles" on public.user_roles for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create index profiles_doctor_id_idx on public.profiles (doctor_id);
create policy "Read own, doctors, or my patients" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or doctor_id = (select auth.uid()) or public.has_role(id, 'doctor'));
create policy "Update own profile" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create table public.session_reports (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.profiles(id) on delete cascade,
  exercise text not null,
  reps int not null default 0,
  good_reps int not null default 0,
  accuracy int not null default 0,
  best_angle int not null default 0,
  duration_seconds int not null default 0,
  angles jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);
grant select, insert, delete on public.session_reports to authenticated;
grant all on public.session_reports to service_role;
alter table public.session_reports enable row level security;
create index session_reports_patient_idx on public.session_reports (patient_id, created_at desc);
create policy "Patient or their doctor reads" on public.session_reports for select to authenticated
  using (patient_id = (select auth.uid()) or patient_id in (select id from public.profiles where doctor_id = (select auth.uid())));
create policy "Patient inserts own" on public.session_reports for insert to authenticated
  with check (patient_id = (select auth.uid()));
create policy "Patient deletes own" on public.session_reports for delete to authenticated
  using (patient_id = (select auth.uid()));

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''));
  insert into public.user_roles (user_id, role)
  values (new.id, case when new.raw_user_meta_data->>'role' = 'doctor' then 'doctor'::app_role else 'patient'::app_role end);
  return new;
end $$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();