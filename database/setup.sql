-- MASINI HUNEDOARA — configurare completă Supabase
-- 1. Creează mai întâi utilizatorul krewgamer1alt@gmail.com în Authentication > Users.
-- 2. Rulează acest script integral în SQL Editor, cu rolul de administrator al proiectului Supabase.
-- Parola contului NU se introduce în acest fișier și NU se folosește în frontend.

create extension if not exists pgcrypto;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'app_role' and typnamespace = 'public'::regnamespace) then
    create type public.app_role as enum ('admin', 'moderator', 'user');
  end if;
end $$;

create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

revoke all on table public.user_roles from public, anon, authenticated;
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

drop policy if exists "Users can read their own roles" on public.user_roles;
create policy "Users can read their own roles"
on public.user_roles for select to authenticated
using ((select auth.uid()) = user_id);

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  );
$$;

revoke execute on function public.has_role(uuid, public.app_role) from public, anon, authenticated;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create table if not exists public.cars (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null check (char_length(title) between 3 and 140),
  brand text not null check (char_length(brand) between 2 and 80),
  model text not null check (char_length(model) between 1 and 100),
  year integer not null check (year between 1900 and 2100),
  price numeric(14, 2) not null check (price >= 0),
  currency text not null default 'EUR' check (currency in ('EUR', 'RON')),
  mileage integer not null check (mileage >= 0),
  fuel text not null check (fuel in ('Benzină', 'Diesel', 'Electric', 'Hibrid', 'GPL')),
  engine_capacity integer not null check (engine_capacity >= 0),
  transmission text not null check (transmission in ('Manuală', 'Automată', 'Semi-automată')),
  power integer not null check (power > 0),
  description text not null check (char_length(description) >= 20),
  contact_name text not null check (char_length(contact_name) >= 2),
  contact_phone text not null check (char_length(contact_phone) >= 6),
  published boolean not null default false,
  status text not null default 'available' check (status in ('available', 'sold')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists cars_public_catalog_idx on public.cars (published, created_at desc);
create index if not exists cars_filter_idx on public.cars (brand, model, year, fuel, transmission);

revoke all on table public.cars from public, anon, authenticated;
grant select on public.cars to anon;
grant select, insert, update, delete on public.cars to authenticated;
grant all on public.cars to service_role;
alter table public.cars enable row level security;

drop policy if exists "Published cars are publicly readable" on public.cars;
create policy "Published cars are publicly readable"
on public.cars for select to anon, authenticated
using (published = true);

drop policy if exists "Administrators can read every car" on public.cars;
create policy "Administrators can read every car"
on public.cars for select to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));

drop policy if exists "Administrators can insert cars" on public.cars;
create policy "Administrators can insert cars"
on public.cars for insert to authenticated
with check ((select public.has_role((select auth.uid()), 'admin')));

drop policy if exists "Administrators can update cars" on public.cars;
create policy "Administrators can update cars"
on public.cars for update to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));

drop policy if exists "Administrators can delete cars" on public.cars;
create policy "Administrators can delete cars"
on public.cars for delete to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));

create or replace function public.set_car_updated_at()
returns trigger
language plpgsql
set search_path = public, pg_temp
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke all on function public.set_car_updated_at() from public, anon, authenticated;

drop trigger if exists cars_set_updated_at on public.cars;
create trigger cars_set_updated_at
before update on public.cars
for each row execute function public.set_car_updated_at();

create table if not exists public.car_images (
  id uuid primary key default gen_random_uuid(),
  car_id uuid not null references public.cars(id) on delete cascade,
  storage_path text not null unique,
  alt_text text not null default '',
  is_primary boolean not null default false,
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default now()
);

create index if not exists car_images_car_idx on public.car_images (car_id, sort_order);
create unique index if not exists car_images_one_primary_idx on public.car_images (car_id) where is_primary;

revoke all on table public.car_images from public, anon, authenticated;
grant select on public.car_images to anon;
grant select, insert, update, delete on public.car_images to authenticated;
grant all on public.car_images to service_role;
alter table public.car_images enable row level security;

drop policy if exists "Images of published cars are publicly readable" on public.car_images;
create policy "Images of published cars are publicly readable"
on public.car_images for select to anon, authenticated
using (exists (
  select 1 from public.cars
  where cars.id = car_images.car_id and cars.published = true
));

drop policy if exists "Administrators can read every image" on public.car_images;
create policy "Administrators can read every image"
on public.car_images for select to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));

drop policy if exists "Administrators can insert images" on public.car_images;
create policy "Administrators can insert images"
on public.car_images for insert to authenticated
with check ((select public.has_role((select auth.uid()), 'admin')));

drop policy if exists "Administrators can update images" on public.car_images;
create policy "Administrators can update images"
on public.car_images for update to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));

drop policy if exists "Administrators can delete images" on public.car_images;
create policy "Administrators can delete images"
on public.car_images for delete to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'car-images',
  'car-images',
  true,
  8388608,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- URL-rile fotografiilor sunt publice, dar încărcarea, înlocuirea și ștergerea sunt doar pentru administrator.
drop policy if exists "Car images are publicly viewable" on storage.objects;
create policy "Car images are publicly viewable"
on storage.objects for select to public
using (bucket_id = 'car-images');

drop policy if exists "Administrators can upload car images" on storage.objects;
create policy "Administrators can upload car images"
on storage.objects for insert to authenticated
with check (bucket_id = 'car-images' and (select public.has_role((select auth.uid()), 'admin')));

drop policy if exists "Administrators can update car images" on storage.objects;
create policy "Administrators can update car images"
on storage.objects for update to authenticated
using (bucket_id = 'car-images' and (select public.has_role((select auth.uid()), 'admin')))
with check (bucket_id = 'car-images' and (select public.has_role((select auth.uid()), 'admin')));

drop policy if exists "Administrators can delete car images" on storage.objects;
create policy "Administrators can delete car images"
on storage.objects for delete to authenticated
using (bucket_id = 'car-images' and (select public.has_role((select auth.uid()), 'admin')));

-- Singurul cont promovat la rolul de administrator este cel ales de proprietar.
do $$
declare
  administrator_id uuid;
begin
  select id into administrator_id from auth.users where email = 'krewgamer1alt@gmail.com';
  if administrator_id is null then
    raise exception 'Creează întâi utilizatorul krewgamer1alt@gmail.com în Authentication > Users, apoi rulează din nou scriptul.';
  end if;

  insert into public.user_roles (user_id, role)
  values (administrator_id, 'admin')
  on conflict (user_id, role) do nothing;
end $$;
