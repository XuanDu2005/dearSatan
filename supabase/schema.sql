-- Dear Santa — Phase 2 Supabase Schema & Storage Setup
-- Run this script once in your Supabase SQL Editor.

-- 1. Letters table
create table if not exists public.letters (
  id text primary key,
  template_id text not null check (template_id in ('evergreen-post', 'a-very-merry-letter', 'first-snow')),
  seal_color text not null check (seal_color in ('burgundy', 'gold', 'forest')),
  stamp_emblem text not null check (stamp_emblem in ('tree', 'snowflake', 'star')),
  recipient_name text not null check (char_length(recipient_name) between 1 and 80),
  salutation text not null check (char_length(salutation) between 1 and 100),
  message text not null check (char_length(message) between 1 and 2000),
  sender_name text not null check (char_length(sender_name) between 1 and 80),
  sign_off text not null check (char_length(sign_off) between 1 and 80),
  polaroid_url text,
  polaroid_caption text check (polaroid_caption is null or char_length(polaroid_caption) <= 100),
  polaroid_photos jsonb not null default '[]'::jsonb,
  music_track text not null default 'silent-night' check (music_track in ('silent-night', 'winter-chimes', 'none')),
  snowfall_enabled boolean not null default true,
  reaction text check (reaction is null or char_length(reaction) <= 60),
  reply_note text check (reply_note is null or char_length(reply_note) <= 240),
  view_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.letters enable row level security;

-- Public read access for shared letter links (/letter/:id)
create policy "Allow public read of letters"
  on public.letters
  for select
  to anon, authenticated
  using (true);

-- Public insert access (no login required to send a letter)
create policy "Allow public insert of letters"
  on public.letters
  for insert
  to anon, authenticated
  with check (
    char_length(id) between 6 and 16
    and char_length(message) <= 2000
  );

-- 2. Safe RPCs for recipient view tracking & reply (prevents arbitrary message edits)
create or replace function public.increment_letter_view(letter_id text)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  new_count integer;
begin
  update public.letters
  set view_count = view_count + 1
  where id = letter_id
  returning view_count into new_count;

  return coalesce(new_count, 0);
end;
$$;

create or replace function public.submit_letter_reply(
  letter_id text,
  new_reaction text default null,
  new_reply text default null
)
returns public.letters
language plpgsql
security definer
set search_path = public
as $$
declare
  updated_row public.letters;
begin
  update public.letters
  set
    reaction = coalesce(nullif(trim(new_reaction), ''), reaction),
    reply_note = coalesce(nullif(trim(new_reply), ''), reply_note)
  where id = letter_id
  returning * into updated_row;

  return updated_row;
end;
$$;

grant execute on function public.increment_letter_view(text) to anon, authenticated;
grant execute on function public.submit_letter_reply(text, text, text) to anon, authenticated;

-- 3. Storage bucket for Polaroid photos
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'polaroids',
  'polaroids',
  true,
  3145728,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

create policy "Public read access for polaroids"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'polaroids');

create policy "Public upload access for polaroids"
  on storage.objects
  for insert
  to anon, authenticated
  with check (bucket_id = 'polaroids');
