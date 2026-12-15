-- ============================================================
-- TipeData (Mulmet) - Supabase Database Schema & RLS Policies
-- Jalankan script ini di Supabase Dashboard -> SQL Editor
-- ============================================================

-- 1. Ekstensi UUID (biasanya sudah aktif di Supabase)
create extension if not exists "pgcrypto";

-- ============================================================
-- 2. TABEL UTAMA
-- ============================================================

-- Tabel Kelas (X RPL 1, X RPL 2, X TKJ 1, dst.)
create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  subject text not null default 'Dasar Pemrograman C',
  teacher_id uuid,
  kkm integer not null default 75 check (kkm between 0 and 100),
  created_at timestamptz not null default now()
);

-- Tabel Profil Pengguna (terhubung 1-to-1 ke auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  role text not null default 'Siswa' check (role in ('Siswa', 'Guru')),
  nisn text,
  class_id uuid references public.classes(id) on delete set null,
  avatar_url text,
  xp integer not null default 0 check (xp >= 0),
  level integer not null default 1 check (level >= 1),
  streak_days integer not null default 0 check (streak_days >= 0),
  last_active_at timestamptz default now(),
  created_at timestamptz not null default now()
);

-- Hubungkan teacher_id pada classes ke profiles
alter table public.classes
  drop constraint if exists classes_teacher_id_fkey;
alter table public.classes
  add constraint classes_teacher_id_fkey
  foreign key (teacher_id) references public.profiles(id) on delete set null;

-- Tabel Pengaturan Guru
create table if not exists public.teacher_settings (
  teacher_id uuid primary key references public.profiles(id) on delete cascade,
  show_quiz_review boolean not null default true,
  allow_quiz_retake boolean not null default true,
  weekly_email_digest boolean not null default false,
  kkm integer not null default 75 check (kkm between 0 and 100),
  updated_at timestamptz not null default now()
);

-- Tabel Progres Materi (Sesi A=0, B=1, C=2, D=3)
create table if not exists public.materi_progress (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  materi_index integer not null check (materi_index between 0 and 3),
  completed_at timestamptz not null default now(),
  unique (student_id, materi_index)
);

-- Tabel Riwayat Kuis Evaluasi
create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  score integer not null check (score between 0 and 100),
  correct_count integer not null default 0,
  total_questions integer not null default 10,
  duration_seconds integer not null default 0,
  topic_breakdown jsonb not null default '{}'::jsonb,
  answers jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- Tabel Skor Mini Games (Sortir Data)
create table if not exists public.game_scores (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  game_type text not null default 'sortir_data',
  score integer not null check (score >= 0),
  duration_seconds integer not null default 0,
  created_at timestamptz not null default now()
);

-- Tabel Latihan Code Playground (1 baris per siswa, disimpan terakhir)
create table if not exists public.playground_submissions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null unique references public.profiles(id) on delete cascade,
  code text not null default '',
  last_output text not null default '',
  updated_at timestamptz not null default now()
);

-- Index untuk mempercepat query dashboard & laporan guru
create index if not exists idx_profiles_role on public.profiles(role);
create index if not exists idx_profiles_class on public.profiles(class_id);
create index if not exists idx_materi_student on public.materi_progress(student_id);
create index if not exists idx_quiz_student_created on public.quiz_attempts(student_id, created_at desc);
create index if not exists idx_game_student_created on public.game_scores(student_id, created_at desc);

-- ============================================================
-- 3. HELPER & TRIGGER OTOMATIS
-- ============================================================

-- Helper untuk cek apakah user yang login adalah Guru (hindari rekursi RLS)
create or replace function public.is_guru()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'Guru'
  );
$$;

-- Trigger: otomatis buat profil saat user baru daftar lewat Supabase Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text;
  v_name text;
  v_class_id uuid;
begin
  v_role := case
    when (new.raw_user_meta_data->>'role') in ('Siswa', 'Guru')
      then new.raw_user_meta_data->>'role'
    else 'Siswa'
  end;

  v_name := coalesce(
    nullif(trim(new.raw_user_meta_data->>'full_name'), ''),
    split_part(new.email, '@', 1)
  );

  begin
    v_class_id := nullif(new.raw_user_meta_data->>'class_id', '')::uuid;
  exception when others then
    v_class_id := null;
  end;

  insert into public.profiles (id, full_name, email, role, nisn, class_id)
  values (
    new.id,
    v_name,
    new.email,
    v_role,
    nullif(trim(new.raw_user_meta_data->>'nisn'), ''),
    v_class_id
  )
  on conflict (id) do nothing;

  if v_role = 'Guru' then
    insert into public.teacher_settings (teacher_id)
    values (new.id)
    on conflict (teacher_id) do nothing;
  end if;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Guard: cegah Siswa mengubah kolom role miliknya sendiri menjadi Guru
create or replace function public.prevent_role_self_escalation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role and not public.is_guru() then
    raise exception 'Tidak diizinkan mengubah role akun';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_prevent_role_escalation on public.profiles;
create trigger trg_prevent_role_escalation
  before update on public.profiles
  for each row execute function public.prevent_role_self_escalation();

-- ============================================================
-- 4. ROW LEVEL SECURITY (RLS)
-- ============================================================

alter table public.classes enable row level security;
alter table public.profiles enable row level security;
alter table public.teacher_settings enable row level security;
alter table public.materi_progress enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.game_scores enable row level security;
alter table public.playground_submissions enable row level security;

-- classes: semua user bisa melihat daftar kelas (termasuk saat register); hanya Guru bisa ubah
drop policy if exists "classes_select_all" on public.classes;
create policy "classes_select_all"
  on public.classes for select
  using (true);

drop policy if exists "classes_manage_guru" on public.classes;
create policy "classes_manage_guru"
  on public.classes for all
  using (public.is_guru())
  with check (public.is_guru());

-- profiles: user melihat/ubah miliknya, Guru bisa melihat & ubah data siswa
drop policy if exists "profiles_select_own_or_guru" on public.profiles;
create policy "profiles_select_own_or_guru"
  on public.profiles for select
  using (auth.uid() = id or public.is_guru());

drop policy if exists "profiles_update_own_or_guru" on public.profiles;
create policy "profiles_update_own_or_guru"
  on public.profiles for update
  using (auth.uid() = id or public.is_guru())
  with check (auth.uid() = id or public.is_guru());

-- teacher_settings: semua user login bisa baca (untuk aturan kuis/KKM), hanya Guru pemilik yang ubah
drop policy if exists "teacher_settings_select_auth" on public.teacher_settings;
create policy "teacher_settings_select_auth"
  on public.teacher_settings for select
  to authenticated
  using (true);

drop policy if exists "teacher_settings_manage_own_guru" on public.teacher_settings;
create policy "teacher_settings_manage_own_guru"
  on public.teacher_settings for all
  using (auth.uid() = teacher_id and public.is_guru())
  with check (auth.uid() = teacher_id and public.is_guru());

-- materi_progress
drop policy if exists "materi_select_own_or_guru" on public.materi_progress;
create policy "materi_select_own_or_guru"
  on public.materi_progress for select
  using (auth.uid() = student_id or public.is_guru());

drop policy if exists "materi_insert_own" on public.materi_progress;
create policy "materi_insert_own"
  on public.materi_progress for insert
  with check (auth.uid() = student_id);

-- quiz_attempts
drop policy if exists "quiz_select_own_or_guru" on public.quiz_attempts;
create policy "quiz_select_own_or_guru"
  on public.quiz_attempts for select
  using (auth.uid() = student_id or public.is_guru());

drop policy if exists "quiz_insert_own" on public.quiz_attempts;
create policy "quiz_insert_own"
  on public.quiz_attempts for insert
  with check (auth.uid() = student_id);

-- game_scores
drop policy if exists "game_select_own_or_guru" on public.game_scores;
create policy "game_select_own_or_guru"
  on public.game_scores for select
  using (auth.uid() = student_id or public.is_guru());

drop policy if exists "game_insert_own" on public.game_scores;
create policy "game_insert_own"
  on public.game_scores for insert
  with check (auth.uid() = student_id);

-- playground_submissions
drop policy if exists "playground_select_own_or_guru" on public.playground_submissions;
create policy "playground_select_own_or_guru"
  on public.playground_submissions for select
  using (auth.uid() = student_id or public.is_guru());

drop policy if exists "playground_upsert_own" on public.playground_submissions;
create policy "playground_upsert_own"
  on public.playground_submissions for insert
  with check (auth.uid() = student_id);

drop policy if exists "playground_update_own" on public.playground_submissions;
create policy "playground_update_own"
  on public.playground_submissions for update
  using (auth.uid() = student_id)
  with check (auth.uid() = student_id);

-- ============================================================
-- 5. STORAGE BUCKET UNTUK FOTO PROFIL (AVATARS)
-- ============================================================

insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

drop policy if exists "avatars_public_read" on storage.objects;
create policy "avatars_public_read"
  on storage.objects for select
  using (bucket_id = 'avatars');

drop policy if exists "avatars_user_upload" on storage.objects;
create policy "avatars_user_upload"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "avatars_user_update" on storage.objects;
create policy "avatars_user_update"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "avatars_user_delete" on storage.objects;
create policy "avatars_user_delete"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- ============================================================
-- 6. DATA AWAL (SEED KELAS)
-- ============================================================

insert into public.classes (name, subject, kkm)
values
  ('X RPL 1', 'Dasar Pemrograman C', 75),
  ('X RPL 2', 'Dasar Pemrograman C', 75),
  ('X TKJ 1', 'Dasar Pemrograman C', 75)
on conflict (name) do nothing;
