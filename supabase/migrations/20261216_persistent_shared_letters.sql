-- Migrate the original text-ID letters table to UUID IDs and shareable slugs.
-- Existing short IDs are retained as slugs so previously shared links continue
-- to resolve after the app switches to exact-slug lookup.

begin;

drop function if exists public.increment_letter_view(text);
drop function if exists public.submit_letter_reply(text, text, text);

alter table public.letters
  add column if not exists slug text,
  add column if not exists title text,
  add column if not exists image_url text,
  add column if not exists is_shared boolean not null default true;

update public.letters
set slug = id,
    title = 'Lá thư Giáng sinh gửi ' || recipient_name,
    image_url = polaroid_url
where slug is null or title is null or image_url is null;

alter table public.letters rename column recipient_name to receiver_name;
alter table public.letters rename column template_id to template;
alter table public.letters
  alter column slug set not null,
  alter column title set not null,
  alter column id drop default,
  alter column id type uuid using gen_random_uuid(),
  alter column id set default gen_random_uuid();

alter table public.letters
  add constraint letters_slug_key unique (slug),
  add constraint letters_slug_length check (char_length(slug) between 7 and 64),
  add constraint letters_title_length check (char_length(title) between 1 and 160);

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

insert into public.letter_responses (letter_id, reaction, reply_note)
select id, reaction, reply_note
from public.letters
where reaction is not null or reply_note is not null;

alter table public.letter_responses enable row level security;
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

create table if not exists public.letter_views (
  id uuid primary key default gen_random_uuid(),
  letter_id uuid not null references public.letters(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.letter_views enable row level security;
revoke all on public.letter_views from anon, authenticated;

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

commit;
