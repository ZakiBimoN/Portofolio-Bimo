create table if not exists projects (id serial primary key, title text not null, description text not null, link text);
alter table projects add column if not exists image text;
create table if not exists careers (id serial primary key, period text not null, role text not null, place text not null);
create table if not exists comments (id serial primary key,
  name text not null check (char_length(name) between 1 and 40),
  body text not null check (char_length(body) between 1 and 200),
  created_at timestamptz default now());
create table if not exists stats (kind text primary key, total int not null default 0);
insert into stats (kind) values ('likes'), ('views') on conflict do nothing;

alter table projects enable row level security;
alter table careers enable row level security;
alter table comments enable row level security;
alter table stats enable row level security;
drop policy if exists "baca proyek" on projects;
drop policy if exists "baca karier" on careers;
drop policy if exists "baca komentar" on comments;
drop policy if exists "tulis komentar" on comments;
drop policy if exists "baca statistik" on stats;
create policy "baca proyek" on projects for select using (true);
create policy "baca karier" on careers for select using (true);
create policy "baca komentar" on comments for select using (true);
create policy "tulis komentar" on comments for insert with check (true);
create policy "baca statistik" on stats for select using (true);

create or replace function hit(k text) returns void language sql security definer set search_path = public
as $$ update stats set total = total + 1 where kind = k $$;

insert into projects (title, description) select * from (values
  ('Haveavision.brand','Pakaian lukis tangan'), ('Aplikasi Web','PHP, Laravel, MySQL')) v
  where not exists (select 1 from projects);
insert into careers (period, role, place) select * from (values
  ('Sekarang','Founder','Haveavision.brand'),
  ('Sekarang','Mahasiswa Teknik Informatika','Universitas Bina Insani'),
  ('Pengalaman','Web Developer Freelance','PHP, Laravel, MySQL')) v
  where not exists (select 1 from careers);
