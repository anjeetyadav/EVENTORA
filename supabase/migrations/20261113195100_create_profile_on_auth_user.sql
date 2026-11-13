create function public.eventora_create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  profile_full_name text :=
    nullif(pg_catalog.btrim(new.raw_user_meta_data ->> 'full_name'), '');
begin
  if profile_full_name is not null
    and pg_catalog.char_length(profile_full_name) not between 2 and 100
  then
    raise exception 'Invalid profile full name'
      using errcode = '22023';
  end if;

  insert into public.profiles (id, full_name)
  values (new.id, profile_full_name)
  on conflict (id) do nothing;

  return new;
end;
$$;

revoke all on function public.eventora_create_profile_for_new_user()
from public, anon, authenticated;

create trigger auth_user_created_profile
after insert on auth.users
for each row execute function public.eventora_create_profile_for_new_user();
