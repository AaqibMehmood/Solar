create extension if not exists pgcrypto;

create table if not exists public.categories (
  id text primary key,
  name text not null,
  slug text not null unique,
  subtitle text not null default '',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.brands (
  id text primary key,
  name text not null,
  status text not null default 'active' check (status in ('active', 'draft')),
  logo text,
  website text
);

create table if not exists public.products (
  id text primary key,
  name text not null,
  slug text not null unique,
  category_id text references public.categories(id) on update cascade on delete set null,
  brand text,
  brand_id text,
  model_number text,
  sku text,
  short_description text not null default '',
  regular_price numeric,
  sale_price numeric,
  stock_quantity integer not null default 0,
  low_stock_alert integer not null default 5,
  contact_for_price boolean not null default false,
  show_price boolean not null default true,
  images text[] not null default '{}',
  specs text[] not null default '{}',
  search_count bigint not null default 0,
  popularity_score numeric not null default 0,
  status text not null default 'published' check (status in ('published', 'draft')),
  featured boolean not null default false,
  price_unit text,
  currency text not null default 'PKR',
  alt text,
  created_at timestamptz not null default now(),
  constraint products_images_max_three check (cardinality(images) <= 3)
);

create table if not exists public.site_settings (
  id text primary key default 'main',
  whatsapp_number text not null default '',
  facebook_url text not null default '',
  instagram_url text not null default '',
  youtube_url text not null default '',
  tiktok_url text not null default '',
  linkedin_url text not null default '',
  phone_number text not null default '',
  company_name text not null default 'REINVENT ENERGIES',
  tagline text not null default 'Empowering Your Energy Choices',
  additional_phone text not null default '',
  email text not null default '',
  address text not null default '',
  head_office_address text not null default '',
  logo text not null default '',
  currency text not null default 'PKR',
  seo_title text not null default '',
  seo_description text not null default '',
  catalog_initialized boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.site_settings
  add column if not exists catalog_initialized boolean not null default false;

create index if not exists products_category_id_idx on public.products(category_id);
create index if not exists products_search_count_idx on public.products(search_count desc);

do $$
begin
  if exists (select 1 from public.categories where id = 'acprotection')
     and not exists (select 1 from public.categories where id = 'ac-protection') then
    update public.categories
    set id = 'ac-protection', name = 'AC Protection', slug = 'ac-protection'
    where id = 'acprotection';
  elsif exists (select 1 from public.categories where id = 'acprotection')
        and exists (select 1 from public.categories where id = 'ac-protection') then
    update public.products set category_id = 'ac-protection' where category_id = 'acprotection';
    delete from public.categories where id = 'acprotection';
  end if;
end $$;

alter table public.products enable row level security;
alter table public.categories enable row level security;
alter table public.brands enable row level security;
alter table public.site_settings enable row level security;

drop policy if exists "Public can read published products" on public.products;
create policy "Public can read published products" on public.products
  for select to anon, authenticated using (status = 'published');
drop policy if exists "Public can read active categories" on public.categories;
create policy "Public can read active categories" on public.categories
  for select to anon, authenticated using (is_active);
drop policy if exists "Public can read active brands" on public.brands;
create policy "Public can read active brands" on public.brands
  for select to anon, authenticated using (status = 'active');
drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings" on public.site_settings
  for select to anon, authenticated using (true);

insert into public.categories (id, name, slug, sort_order) values
  ('ac-protection', 'AC Protection', 'ac-protection', 10),
  ('accessories', 'Accessories', 'accessories', 20),
  ('dc-protection', 'DC Protection', 'dc-protection', 30),
  ('energy-storage', 'Energy Storage', 'energy-storage', 40),
  ('hybrid-inverters', 'Hybrid Inverters', 'hybrid-inverters', 50),
  ('lithium-batteries', 'Lithium Batteries', 'lithium-batteries', 60),
  ('mounting-structures', 'Mounting Structures', 'mounting-structures', 70),
  ('solar-inverters', 'Solar Inverters', 'solar-inverters', 80),
  ('solar-panels', 'Solar Panels', 'solar-panels', 90),
  ('vfds', 'VFDs', 'vfds', 100)
on conflict (id) do update set name = excluded.name, slug = excluded.slug;

insert into public.site_settings (id, whatsapp_number, phone_number)
values ('main', '+923225478991', '+92-55-3419847')
on conflict (id) do nothing;

create or replace function public.increment_product_search(product_ids text[])
returns void
language sql
security definer
set search_path = public
as $$
  update public.products
  set search_count = search_count + 1
  where id = any(product_ids) and status = 'published';
$$;

revoke all on function public.increment_product_search(text[]) from public;
grant execute on function public.increment_product_search(text[]) to anon, authenticated;

grant select on public.products, public.categories, public.brands, public.site_settings to anon, authenticated;
grant all on public.products, public.categories, public.brands, public.site_settings to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 5242880, array['image/jpeg','image/png','image/webp','image/gif','image/avif'])
on conflict (id) do update set public = true, file_size_limit = 5242880;

drop policy if exists "Public can view product images" on storage.objects;
create policy "Public can view product images" on storage.objects
  for select to anon, authenticated using (bucket_id = 'product-images');

alter table public.products replica identity full;
alter table public.categories replica identity full;
alter table public.site_settings replica identity full;
do $$
begin
  alter publication supabase_realtime add table public.products;
exception when duplicate_object then null;
end $$;
do $$
begin
  alter publication supabase_realtime add table public.categories;
exception when duplicate_object then null;
end $$;
do $$
begin
  alter publication supabase_realtime add table public.site_settings;
exception when duplicate_object then null;
end $$;
