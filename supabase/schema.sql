-- ============================================================================
-- HOGA B Action Plan & Production Monitoring System
-- Supabase Database Schema
-- ============================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ----------------------------------------------------------------------------
-- 1. Profiles (extends Supabase Auth users)
-- ----------------------------------------------------------------------------
create table public.profiles (
  id uuid references auth.users not null primary key,
  full_name text,
  role text check (role in ('admin', 'ie', 'spv', 'operator')) default 'operator',
  line text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.profiles enable row level security;

create policy "Profiles are viewable by authenticated users"
  on public.profiles for select
  using (auth.role() = 'authenticated');

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- ----------------------------------------------------------------------------
-- 2. 3D Attachment Requests (with Waiting Approval / In Progress / Done)
-- ----------------------------------------------------------------------------
create table public.sheet_3d_attachment (
  id uuid default uuid_generate_v4() primary key,
  no integer,
  line text,
  request_by text,
  jenis_attachment text,
  qty integer default 0,
  status text check (status in ('Waiting Approval', 'In Progress', 'Done')) default 'Waiting Approval',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  created_by uuid references auth.users
);

alter table public.sheet_3d_attachment enable row level security;

create policy "Authenticated users can view 3d attachment"
  on public.sheet_3d_attachment for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can insert 3d attachment"
  on public.sheet_3d_attachment for insert
  with check (auth.role() = 'authenticated');

create policy "Authenticated users can update 3d attachment"
  on public.sheet_3d_attachment for update
  using (auth.role() = 'authenticated');

create policy "Authenticated users can delete 3d attachment"
  on public.sheet_3d_attachment for delete
  using (auth.role() = 'authenticated');

-- ----------------------------------------------------------------------------
-- 3. Attachment Monitoring & Evaluation
-- ----------------------------------------------------------------------------
create table public.sheet_attachment_monitoring (
  id uuid default uuid_generate_v4() primary key,
  no integer,
  module text,
  nama_op text,
  proses text,
  foto text,
  standar text,
  pre_layout text,
  actual text,
  opini_technisi text check (opini_technisi in ('OK / Approved', 'Perlu Adjustment', 'Modifikasi Guide', 'Pending Trial')),
  remarks text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  created_by uuid references auth.users
);

alter table public.sheet_attachment_monitoring enable row level security;

create policy "Authenticated users can view attachment monitoring"
  on public.sheet_attachment_monitoring for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can insert attachment monitoring"
  on public.sheet_attachment_monitoring for insert
  with check (auth.role() = 'authenticated');

create policy "Authenticated users can update attachment monitoring"
  on public.sheet_attachment_monitoring for update
  using (auth.role() = 'authenticated');

create policy "Authenticated users can delete attachment monitoring"
  on public.sheet_attachment_monitoring for delete
  using (auth.role() = 'authenticated');

-- ----------------------------------------------------------------------------
-- 4. Balance Hangtag & Delivery Tracking
-- ----------------------------------------------------------------------------
create table public.sheet_balance_hangtag (
  id uuid default uuid_generate_v4() primary key,
  no_ text,
  line text,
  buyer text,
  style text,
  file_number text,
  po text,
  order_qty integer default 0,
  prod_qty integer default 0,
  delivery_date date,
  qty_per_delivery_date integer default 0,
  total_output integer default 0,
  balance integer default 0,
  estimasi_finish date,
  remarks text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  created_by uuid references auth.users
);

alter table public.sheet_balance_hangtag enable row level security;

create policy "Authenticated users can view balance hangtag"
  on public.sheet_balance_hangtag for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can insert balance hangtag"
  on public.sheet_balance_hangtag for insert
  with check (auth.role() = 'authenticated');

create policy "Authenticated users can update balance hangtag"
  on public.sheet_balance_hangtag for update
  using (auth.role() = 'authenticated');

create policy "Authenticated users can delete balance hangtag"
  on public.sheet_balance_hangtag for delete
  using (auth.role() = 'authenticated');

-- ----------------------------------------------------------------------------
-- 5. Line Balancing Monitoring
-- ----------------------------------------------------------------------------
create table public.sheet_line_balancing (
  id uuid default uuid_generate_v4() primary key,
  no integer,
  line text,
  style text,
  module text,
  nik text,
  nama text,
  process text,
  output_module integer default 0,
  issue text,
  corrective_action text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  created_by uuid references auth.users
);

alter table public.sheet_line_balancing enable row level security;

create policy "Authenticated users can view line balancing"
  on public.sheet_line_balancing for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can insert line balancing"
  on public.sheet_line_balancing for insert
  with check (auth.role() = 'authenticated');

create policy "Authenticated users can update line balancing"
  on public.sheet_line_balancing for update
  using (auth.role() = 'authenticated');

create policy "Authenticated users can delete line balancing"
  on public.sheet_line_balancing for delete
  using (auth.role() = 'authenticated');

-- ----------------------------------------------------------------------------
-- 6. Defect Monitoring (QC In-Line)
-- ----------------------------------------------------------------------------
create table public.sheet_defect_monitoring (
  id uuid default uuid_generate_v4() primary key,
  no_ text,
  tanggal date,
  line text,
  buyer text,
  style text,
  nik text,
  nama_operator text,
  proses text,
  defect text,
  jumlah_defect integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  created_by uuid references auth.users
);

alter table public.sheet_defect_monitoring enable row level security;

create policy "Authenticated users can view defect monitoring"
  on public.sheet_defect_monitoring for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can insert defect monitoring"
  on public.sheet_defect_monitoring for insert
  with check (auth.role() = 'authenticated');

create policy "Authenticated users can update defect monitoring"
  on public.sheet_defect_monitoring for update
  using (auth.role() = 'authenticated');

create policy "Authenticated users can delete defect monitoring"
  on public.sheet_defect_monitoring for delete
  using (auth.role() = 'authenticated');

-- ----------------------------------------------------------------------------
-- 7. Audit Log (optional, tracks changes)
-- ----------------------------------------------------------------------------
create table public.audit_logs (
  id uuid default uuid_generate_v4() primary key,
  sheet_name text,
  action text,
  row_id uuid,
  changed_by uuid references auth.users,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.audit_logs enable row level security;

create policy "Authenticated users can view audit logs"
  on public.audit_logs for select
  using (auth.role() = 'authenticated');

-- ----------------------------------------------------------------------------
-- Helper: auto-update updated_at on changes
-- ----------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

do $$
declare table_name text;
begin
  for table_name in (
    select tablename from pg_tables where schemaname = 'public'
      and tablename like 'sheet_%'
  ) loop
    execute 'create trigger update_' || quote_ident(table_name) || '_updated_at
      before update on public.' || quote_ident(table_name) || '
      for each row
      execute function public.handle_updated_at()';
  end loop;
end $$;
