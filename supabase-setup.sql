-- Run once in Supabase > SQL Editor
create table admins (user_id uuid primary key references auth.users);
create table profiles (id uuid primary key references auth.users, name text not null, genre text, bio text, link text, approved boolean not null default false);
create table tracks (id bigint generated always as identity primary key, artist_id uuid not null references profiles,
  title text not null, audio_url text not null, notes text, status text not null default 'Submitted', label_note text);
create table notes (id bigint generated always as identity primary key, user_id uuid not null references auth.users, message text not null);

create function is_admin() returns boolean language sql security definer set search_path = public
as $$ select exists(select 1 from admins where user_id = auth.uid()) $$;

alter table admins enable row level security;
alter table profiles enable row level security;
alter table tracks enable row level security;
alter table notes enable row level security;

grant select on profiles, tracks to anon;
grant select, insert, update on profiles, tracks to authenticated;
grant select on notes to authenticated;

create policy p_read on profiles for select using (true);
create policy p_add on profiles for insert with check (id = auth.uid());
create policy p_edit on profiles for update using (id = auth.uid());
create policy t_read on tracks for select using (status = 'Released' or artist_id = auth.uid() or is_admin());
create policy t_add on tracks for insert with check (artist_id = auth.uid());
create policy t_edit on tracks for update using (artist_id = auth.uid() or is_admin());
create policy n_read on notes for select using (user_id = auth.uid());

-- Artists cannot change status or label messages
create function guard_track() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then
    if tg_op = 'INSERT' then new.status := 'Submitted'; new.label_note := null;
    else
      new.artist_id := old.artist_id; new.label_note := old.label_note;
      -- any artist edit goes back for review
      new.status := 'Submitted';
    end if;
  end if;
  return new;
end $$;
create trigger guard before insert or update on tracks for each row execute function guard_track();

create function notify_track() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    insert into notes(user_id, message) select user_id, 'New submission: ' || new.title from admins;
  elsif new.status is distinct from old.status or new.label_note is distinct from old.label_note then
    insert into notes(user_id, message) values (new.artist_id, new.title || ' is now: ' || new.status || '. ' || coalesce(new.label_note, ''));
  end if;
  return new;
end $$;
create trigger notify after insert or update on tracks for each row execute function notify_track();

-- After you sign in once, make yourself the label admin:
-- insert into admins select id from auth.users where email = 'YOUR_EMAIL';
