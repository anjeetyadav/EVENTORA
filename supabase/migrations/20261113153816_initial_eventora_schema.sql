create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_full_name_not_blank
    check (full_name is null or length(btrim(full_name)) > 0)
);

create table public.cities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  state text not null,
  country text not null,
  slug text not null unique,
  is_active boolean not null default true,
  constraint cities_name_not_blank check (length(btrim(name)) > 0),
  constraint cities_state_not_blank check (length(btrim(state)) > 0),
  constraint cities_country_not_blank check (length(btrim(country)) > 0),
  constraint cities_slug_format
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  parent_id uuid references public.categories (id) on delete set null,
  icon text,
  is_active boolean not null default true,
  constraint categories_name_not_blank check (length(btrim(name)) > 0),
  constraint categories_slug_format
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint categories_parent_not_self check (parent_id is null or parent_id <> id)
);

create table public.vendors (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  slug text not null unique,
  description text,
  owner_id uuid not null references public.profiles (id) on delete restrict,
  verification_status text not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint vendors_business_name_not_blank
    check (length(btrim(business_name)) > 0),
  constraint vendors_slug_format
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint vendors_verification_status_valid
    check (verification_status in ('pending', 'verified', 'rejected', 'suspended'))
);

create table public.vendor_locations (
  id uuid primary key default gen_random_uuid(),
  vendor_id uuid not null references public.vendors (id) on delete cascade,
  city_id uuid not null references public.cities (id) on delete restrict,
  address text not null,
  locality text,
  latitude numeric(9, 6),
  longitude numeric(9, 6),
  constraint vendor_locations_address_not_blank
    check (length(btrim(address)) > 0),
  constraint vendor_locations_latitude_range
    check (latitude is null or latitude between -90 and 90),
  constraint vendor_locations_longitude_range
    check (longitude is null or longitude between -180 and 180),
  constraint vendor_locations_coordinates_together
    check ((latitude is null) = (longitude is null))
);

create table public.listings (
  id uuid primary key default gen_random_uuid(),
  vendor_id uuid not null references public.vendors (id) on delete cascade,
  category_id uuid not null references public.categories (id) on delete restrict,
  title text not null,
  slug text not null,
  description text,
  price_from_paise bigint not null,
  pricing_model text not null,
  min_capacity integer,
  max_capacity integer,
  status text not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint listings_vendor_slug_unique unique (vendor_id, slug),
  constraint listings_title_not_blank check (length(btrim(title)) > 0),
  constraint listings_slug_format
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint listings_price_nonnegative check (price_from_paise >= 0),
  constraint listings_pricing_model_valid
    check (pricing_model in ('fixed', 'per_event', 'per_guest', 'per_hour', 'starting_at', 'custom_quote')),
  constraint listings_min_capacity_nonnegative
    check (min_capacity is null or min_capacity >= 0),
  constraint listings_max_capacity_nonnegative
    check (max_capacity is null or max_capacity >= 0),
  constraint listings_capacity_order
    check (
      min_capacity is null
      or max_capacity is null
      or max_capacity >= min_capacity
    ),
  constraint listings_status_valid
    check (status in ('draft', 'published', 'archived'))
);

create table public.listing_media (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings (id) on delete cascade,
  media_url text not null,
  media_type text not null default 'image',
  display_order integer not null default 0,
  constraint listing_media_url_not_blank check (length(btrim(media_url)) > 0),
  constraint listing_media_type_valid check (media_type in ('image', 'video')),
  constraint listing_media_display_order_nonnegative check (display_order >= 0),
  constraint listing_media_listing_order_unique unique (listing_id, display_order)
);

create table public.packages (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings (id) on delete cascade,
  name text not null,
  description text,
  price_paise bigint not null,
  inclusions text[] not null default '{}'::text[],
  is_active boolean not null default true,
  constraint packages_listing_name_unique unique (listing_id, name),
  constraint packages_name_not_blank check (length(btrim(name)) > 0),
  constraint packages_price_nonnegative check (price_paise >= 0)
);

create index categories_parent_id_idx on public.categories (parent_id);
create index vendors_owner_id_idx on public.vendors (owner_id);
create index vendor_locations_vendor_id_idx on public.vendor_locations (vendor_id);
create index vendor_locations_city_id_idx on public.vendor_locations (city_id);
create index listings_category_published_price_idx
  on public.listings (category_id, price_from_paise)
  where status = 'published';
create index packages_listing_active_idx
  on public.packages (listing_id, is_active);

create function public.eventora_set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := pg_catalog.now();
  return new;
end;
$$;

revoke all on function public.eventora_set_updated_at() from public, anon, authenticated;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.eventora_set_updated_at();

create trigger vendors_set_updated_at
before update on public.vendors
for each row execute function public.eventora_set_updated_at();

create trigger listings_set_updated_at
before update on public.listings
for each row execute function public.eventora_set_updated_at();

create function public.eventora_prevent_vendor_self_verification()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if (
      new.verification_status is distinct from old.verification_status
      or new.owner_id is distinct from old.owner_id
    )
    and current_user not in ('postgres', 'service_role')
    and (select auth.role()) is distinct from 'service_role'
  then
    raise exception 'Only a privileged administrator can change vendor ownership or verification status.';
  end if;

  return new;
end;
$$;

revoke all on function public.eventora_prevent_vendor_self_verification()
from public, anon, authenticated;

create trigger vendors_prevent_self_verification
before update on public.vendors
for each row execute function public.eventora_prevent_vendor_self_verification();

create function public.eventora_is_vendor_owner(target_vendor_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.vendors as vendor
    where vendor.id = target_vendor_id
      and vendor.owner_id = (select auth.uid())
  );
$$;

revoke all on function public.eventora_is_vendor_owner(uuid)
from public, anon, authenticated;
grant execute on function public.eventora_is_vendor_owner(uuid) to authenticated;

create function public.eventora_get_vendor_location_private_details(
  target_location_id uuid
)
returns table (address text, latitude numeric, longitude numeric)
language sql
stable
security definer
set search_path = ''
as $$
  select location.address, location.latitude, location.longitude
  from public.vendor_locations as location
  where location.id = target_location_id
    and public.eventora_is_vendor_owner(location.vendor_id);
$$;

revoke all on function public.eventora_get_vendor_location_private_details(uuid)
from public, anon, authenticated;
grant execute on function public.eventora_get_vendor_location_private_details(uuid)
to authenticated;

alter table public.profiles enable row level security;
alter table public.cities enable row level security;
alter table public.categories enable row level security;
alter table public.vendors enable row level security;
alter table public.vendor_locations enable row level security;
alter table public.listings enable row level security;
alter table public.listing_media enable row level security;
alter table public.packages enable row level security;

create policy "Profiles are readable by their owner"
on public.profiles
for select to authenticated
using ((select auth.uid()) = id);

create policy "Owners can create their profile"
on public.profiles
for insert to authenticated
with check ((select auth.uid()) = id);

create policy "Owners can update their profile"
on public.profiles
for update to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

create policy "Active cities are publicly readable"
on public.cities
for select to anon, authenticated
using (is_active);

create policy "Active categories are publicly readable"
on public.categories
for select to anon, authenticated
using (is_active);

create policy "Verified vendors are publicly readable"
on public.vendors
for select to anon, authenticated
using (verification_status = 'verified');

create policy "Owners can read their vendors"
on public.vendors
for select to authenticated
using (public.eventora_is_vendor_owner(id));

create policy "Users can create pending vendors for themselves"
on public.vendors
for insert to authenticated
with check (
  owner_id = (select auth.uid())
  and verification_status = 'pending'
);

create policy "Owners can update their vendors"
on public.vendors
for update to authenticated
using (public.eventora_is_vendor_owner(id))
with check (public.eventora_is_vendor_owner(id));

create policy "Owners can delete their vendors"
on public.vendors
for delete to authenticated
using (public.eventora_is_vendor_owner(id));

create policy "Locations for published listings are publicly readable"
on public.vendor_locations
for select to anon, authenticated
using (
  exists (
    select 1
    from public.listings as listing
    join public.vendors as vendor
      on vendor.id = listing.vendor_id
    join public.cities as city
      on city.id = public.vendor_locations.city_id
    where listing.vendor_id = public.vendor_locations.vendor_id
      and listing.status = 'published'
      and vendor.verification_status = 'verified'
      and city.is_active
  )
);

create policy "Owners can read their vendor locations"
on public.vendor_locations
for select to authenticated
using (public.eventora_is_vendor_owner(vendor_id));

create policy "Owners can create their vendor locations"
on public.vendor_locations
for insert to authenticated
with check (public.eventora_is_vendor_owner(vendor_id));

create policy "Owners can update their vendor locations"
on public.vendor_locations
for update to authenticated
using (public.eventora_is_vendor_owner(vendor_id))
with check (public.eventora_is_vendor_owner(vendor_id));

create policy "Owners can delete their vendor locations"
on public.vendor_locations
for delete to authenticated
using (public.eventora_is_vendor_owner(vendor_id));

create policy "Published listings from verified vendors are public"
on public.listings
for select to anon, authenticated
using (
  status = 'published'
  and exists (
    select 1
    from public.vendors as vendor
    where vendor.id = vendor_id
      and vendor.verification_status = 'verified'
  )
);

create policy "Owners can read their listings"
on public.listings
for select to authenticated
using (public.eventora_is_vendor_owner(vendor_id));

create policy "Owners can create listings for their vendors"
on public.listings
for insert to authenticated
with check (
  public.eventora_is_vendor_owner(vendor_id)
  and (
    status <> 'published'
    or exists (
      select 1
      from public.vendors as vendor
      where vendor.id = vendor_id
        and vendor.verification_status = 'verified'
    )
  )
);

create policy "Owners can update their listings"
on public.listings
for update to authenticated
using (public.eventora_is_vendor_owner(vendor_id))
with check (
  public.eventora_is_vendor_owner(vendor_id)
  and (
    status <> 'published'
    or exists (
      select 1
      from public.vendors as vendor
      where vendor.id = vendor_id
        and vendor.verification_status = 'verified'
    )
  )
);

create policy "Owners can delete their listings"
on public.listings
for delete to authenticated
using (public.eventora_is_vendor_owner(vendor_id));

create policy "Media for published listings is publicly readable"
on public.listing_media
for select to anon, authenticated
using (
  exists (
    select 1
    from public.listings as listing
    join public.vendors as vendor
      on vendor.id = listing.vendor_id
    where listing.id = public.listing_media.listing_id
      and listing.status = 'published'
      and vendor.verification_status = 'verified'
  )
);

create policy "Owners can read their listing media"
on public.listing_media
for select to authenticated
using (
  exists (
    select 1
    from public.listings as listing
    where listing.id = public.listing_media.listing_id
      and public.eventora_is_vendor_owner(listing.vendor_id)
  )
);

create policy "Owners can create their listing media"
on public.listing_media
for insert to authenticated
with check (
  exists (
    select 1
    from public.listings as listing
    where listing.id = public.listing_media.listing_id
      and public.eventora_is_vendor_owner(listing.vendor_id)
  )
);

create policy "Owners can update their listing media"
on public.listing_media
for update to authenticated
using (
  exists (
    select 1
    from public.listings as listing
    where listing.id = public.listing_media.listing_id
      and public.eventora_is_vendor_owner(listing.vendor_id)
  )
)
with check (
  exists (
    select 1
    from public.listings as listing
    where listing.id = public.listing_media.listing_id
      and public.eventora_is_vendor_owner(listing.vendor_id)
  )
);

create policy "Owners can delete their listing media"
on public.listing_media
for delete to authenticated
using (
  exists (
    select 1
    from public.listings as listing
    where listing.id = public.listing_media.listing_id
      and public.eventora_is_vendor_owner(listing.vendor_id)
  )
);

create policy "Active packages for published listings are public"
on public.packages
for select to anon, authenticated
using (
  is_active
  and exists (
    select 1
    from public.listings as listing
    join public.vendors as vendor
      on vendor.id = listing.vendor_id
    where listing.id = public.packages.listing_id
      and listing.status = 'published'
      and vendor.verification_status = 'verified'
  )
);

create policy "Owners can read their packages"
on public.packages
for select to authenticated
using (
  exists (
    select 1
    from public.listings as listing
    where listing.id = public.packages.listing_id
      and public.eventora_is_vendor_owner(listing.vendor_id)
  )
);

create policy "Owners can create their packages"
on public.packages
for insert to authenticated
with check (
  exists (
    select 1
    from public.listings as listing
    where listing.id = public.packages.listing_id
      and public.eventora_is_vendor_owner(listing.vendor_id)
  )
);

create policy "Owners can update their packages"
on public.packages
for update to authenticated
using (
  exists (
    select 1
    from public.listings as listing
    where listing.id = public.packages.listing_id
      and public.eventora_is_vendor_owner(listing.vendor_id)
  )
)
with check (
  exists (
    select 1
    from public.listings as listing
    where listing.id = public.packages.listing_id
      and public.eventora_is_vendor_owner(listing.vendor_id)
  )
);

create policy "Owners can delete their packages"
on public.packages
for delete to authenticated
using (
  exists (
    select 1
    from public.listings as listing
    where listing.id = public.packages.listing_id
      and public.eventora_is_vendor_owner(listing.vendor_id)
  )
);

revoke all on table
  public.profiles,
  public.cities,
  public.categories,
  public.vendors,
  public.vendor_locations,
  public.listings,
  public.listing_media,
  public.packages
from public, anon, authenticated;

grant select on public.profiles to authenticated;
grant insert (id, full_name, phone, avatar_url)
on public.profiles to authenticated;
grant update (full_name, phone, avatar_url)
on public.profiles to authenticated;

grant select on public.cities, public.categories to anon, authenticated;

grant select (id, business_name, slug, description, verification_status, created_at, updated_at)
on public.vendors to anon, authenticated;
grant insert (business_name, slug, description, owner_id)
on public.vendors to authenticated;
grant update (business_name, slug, description)
on public.vendors to authenticated;
grant delete on public.vendors to authenticated;

grant select (id, vendor_id, city_id, locality)
on public.vendor_locations to anon, authenticated;
grant select on public.listings, public.listing_media, public.packages
to anon, authenticated;

grant insert (vendor_id, city_id, address, locality, latitude, longitude),
  update (city_id, address, locality, latitude, longitude)
on public.vendor_locations to authenticated;
grant delete on public.vendor_locations to authenticated;

grant insert (vendor_id, category_id, title, slug, description, price_from_paise, pricing_model, min_capacity, max_capacity, status),
  update (vendor_id, category_id, title, slug, description, price_from_paise, pricing_model, min_capacity, max_capacity, status)
on public.listings to authenticated;
grant delete on public.listings to authenticated;

grant insert (listing_id, media_url, media_type, display_order),
  update (listing_id, media_url, media_type, display_order)
on public.listing_media to authenticated;
grant delete on public.listing_media to authenticated;

grant insert (listing_id, name, description, price_paise, inclusions, is_active),
  update (listing_id, name, description, price_paise, inclusions, is_active)
on public.packages to authenticated;
grant delete on public.packages to authenticated;
