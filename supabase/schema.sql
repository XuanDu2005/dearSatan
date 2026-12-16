-- Dear Santa schema for new Supabase projects.
-- For a database that already has the older text-ID schema, run
-- migrations/20261216_persistent_shared_letters.sql instead.

create table if not exists public.letters (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (char_length(slug) between 7 and 64),
  title text not null check (char_length(title) between 1 and 160),
  template text not null check (template in ('evergreen-post', 'a-very-merry-letter', 'first-snow')),
  seal_color text not null check (seal_color in ('burgundy', 'gold', 'forest')),
  stamp_emblem text not null check (stamp_emblem in ('tree', 'snowflake', 'star')),
  receiver_name text not null check (char_length(receiver_name) between 1 and 80),
  salutation text not null check (char_length(salutation) between 1 and 100),
  message text not null check (char_length(message) between 1 and 2000),
  sender_name text not null check (char_length(sender_name) between 1 and 80),
  sign_off text not null check (char_length(sign_off) between 1 and 80),
  image_url text,
  polaroid_url text,
  polaroid_caption text check (polaroid_caption is null or char_length(polaroid_caption) <= 100),
  polaroid_photos jsonb not null default '[]'::jsonb,
  music_track text not null default 'silent-night' check (music_track in ('silent-night', 'winter-chimes', 'none')),
  snowfall_enabled boolean not null default true,
  is_shared boolean not null default true,
  reaction text check (reaction is null or char_length(reaction) <= 60),
  reply_note text check (reply_note is null or char_length(reply_note) <= 240),
  view_count integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.letters enable row level security;
drop policy if exists "Allow public read of letters" on public.letters;
drop policy if exists "Allow public insert of letters" on public.letters;
drop policy if exists "Read shared letters" on public.letters;
drop policy if exists "Create shared letters" on public.letters;

create policy "Read shared letters"
  on public.letters for select to anon, authenticated
  using (is_shared = true);

create policy "Create shared letters"
  on public.letters for insert to anon, authenticated
  with check (is_shared = true);

revoke update, delete on public.letters from anon, authenticated;
grant select, insert on public.letters to anon, authenticated;

create table if not exists public.letter_responses (
  id uuid primary key default gen_random_uuid(),
  letter_id uuid not null references public.letters(id) on delete cascade,
  reaction text check (reaction is null or char_length(reaction) <= 60),
  reply_note text check (reply_note is null or char_length(reply_note) <= 240),
  created_at timestamptz not null default now(),
  check (reaction is not null or reply_note is not null)
);

alter table public.letter_responses enable row level security;
drop policy if exists "Read shared letter responses" on public.letter_responses;
drop policy if exists "Create shared letter responses" on public.letter_responses;

create policy "Read shared letter responses"
  on public.letter_responses for select to anon, authenticated
  using (exists (
    select 1 from public.letters
    where letters.id = letter_responses.letter_id and letters.is_shared = true
  ));

create policy "Create shared letter responses"
  on public.letter_responses for insert to anon, authenticated
  with check (exists (
    select 1 from public.letters
    where letters.id = letter_responses.letter_id and letters.is_shared = true
  ));

revoke update, delete on public.letter_responses from anon, authenticated;
grant select, insert on public.letter_responses to anon, authenticated;

-- Keep view tracking append-only so anonymous visits never update a letter row.
create table if not exists public.letter_views (
  id uuid primary key default gen_random_uuid(),
  letter_id uuid not null references public.letters(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.letter_views enable row level security;
revoke all on public.letter_views from anon, authenticated;

drop function if exists public.increment_letter_view(text);
drop function if exists public.increment_letter_view(uuid);
create function public.increment_letter_view(p_letter_id uuid)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  new_count integer;
begin
  if not exists (
    select 1 from public.letters
    where id = p_letter_id and is_shared = true
  ) then
    return 0;
  end if;

  insert into public.letter_views (letter_id) values (p_letter_id);
  select count(*)::integer into new_count
  from public.letter_views where letter_id = p_letter_id;
  return new_count;
end;
$$;

grant execute on function public.increment_letter_view(uuid) to anon, authenticated;

-- Supabase Storage bucket for uploaded Polaroid photos.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'polaroids',
  'polaroids',
  true,
  3145728,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

drop policy if exists "Public read access for polaroids" on storage.objects;
drop policy if exists "Public upload access for polaroids" on storage.objects;
create policy "Public read access for polaroids"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'polaroids');
create policy "Public upload access for polaroids"
  on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'polaroids');
