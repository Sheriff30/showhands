-- Showhands, in its own schema: the Supabase project is shared by the portfolio's apps.
create schema if not exists showhands;
grant usage on schema showhands to anon, authenticated, service_role;

create table showhands.polls (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  -- What people type to join. No letters or numbers that look alike.
  code text not null unique check (code ~ '^[A-Z2-9]{5}$'),
  kind text not null check (kind in ('choice', 'scale', 'words')),
  question text not null check (char_length(question) between 1 and 140),
  options text[] not null default '{}',
  -- May someone pick more than one?
  is_many boolean not null default false,
  is_open boolean not null default true,
  created_at timestamptz not null default clock_timestamp(),
  check (kind <> 'choice' or cardinality(options) between 2 and 6)
);
-- One raised hand: an option's place, a score, or a word. Who raised it is only a random number kept in their browser.
create table showhands.answers (
  poll_id uuid not null references showhands.polls (id) on delete cascade,
  voter uuid not null,
  answer text not null check (char_length(answer) between 1 and 30),
  created_at timestamptz not null default now(),
  primary key (poll_id, voter, answer)
);
create index polls_owner_id_idx on showhands.polls (owner_id, created_at);

-- Nobody reaches the tables: the functions below say what may be seen and done.
alter table showhands.polls enable row level security;
alter table showhands.answers enable row level security;
grant all on all tables in schema showhands to service_role;

-- A poll as everyone sees it: how many for each answer, and never who.
create function showhands.poll_json(p showhands.polls) returns jsonb
language sql stable set search_path = '' as $$
  select jsonb_build_object('id', p.id, 'code', p.code, 'kind', p.kind, 'question', p.question, 'options', p.options, 'isMany', p.is_many, 'isOpen', p.is_open,
    'people', (select count(distinct a.voter) from showhands.answers a where a.poll_id = p.id),
    'counts', coalesce((select jsonb_object_agg(c.answer, c.count) from (
      select a.answer, count(*) from showhands.answers a where a.poll_id = p.id group by a.answer order by count(*) desc limit 60) c), '{}'));
$$;

create function showhands.my_polls() returns jsonb
language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(showhands.poll_json(p) order by p.created_at desc), '[]') from showhands.polls p where p.owner_id = (select auth.uid());
$$;

create function showhands.create_poll(kind text, question text, options text[], is_many boolean) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  letters constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  made uuid;
begin
  if me is null then raise exception 'Sign in first' using errcode = '42501'; end if;
  if (select count(*) from showhands.polls where owner_id = me) >= 100 then raise exception 'Too many polls' using errcode = '54000'; end if;
  if exists (select 1 from unnest(options) o where char_length(btrim(o)) not between 1 and 60) then raise exception 'An option is empty or too long' using errcode = '23514'; end if;
  loop
    begin
      insert into showhands.polls (owner_id, code, kind, question, options, is_many)
      values (me, (select string_agg(substr(letters, 1 + (get_byte(b.bytes, i) & 31), 1), '') from (select extensions.gen_random_bytes(5) bytes) b, generate_series(0, 4) i),
        create_poll.kind, btrim(create_poll.question), case when create_poll.kind = 'choice' then array(select btrim(o) from unnest(create_poll.options) o) else '{}' end,
        create_poll.kind = 'choice' and create_poll.is_many) returning id into made;
      return made;
    exception when unique_violation then null; -- Someone has that code. Try another.
    end;
  end loop;
end $$;

create function showhands.set_open(poll uuid, is_open boolean) returns void
language sql security definer set search_path = '' as $$
  update showhands.polls p set is_open = set_open.is_open where p.id = poll and p.owner_id = (select auth.uid());
$$;
create function showhands.clear_poll(poll uuid) returns void
language sql security definer set search_path = '' as $$
  delete from showhands.answers a using showhands.polls p where p.id = poll and p.owner_id = (select auth.uid()) and a.poll_id = p.id;
$$;
create function showhands.delete_poll(poll uuid) returns void
language sql security definer set search_path = '' as $$
  delete from showhands.polls p where p.id = poll and p.owner_id = (select auth.uid());
$$;

-- For someone with the code: the poll, and what they answered.
create function showhands.get_poll(code text, voter uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select showhands.poll_json(p) || jsonb_build_object('mine', coalesce((select jsonb_agg(a.answer) from showhands.answers a where a.poll_id = p.id and a.voter = get_poll.voter), '[]'))
  from showhands.polls p where p.code = upper(btrim(get_poll.code));
$$;

-- Answers replace whatever the same browser said before; none takes the hand down.
create function showhands.answer(code text, voter uuid, answers text[]) returns void
language plpgsql security definer set search_path = '' as $$
declare
  p showhands.polls;
  given text[] := array(select distinct lower(btrim(a)) from unnest(answers) a where btrim(a) <> '');
begin
  select * into p from showhands.polls where polls.code = upper(btrim(answer.code)) for share;
  if not found then raise exception 'No such poll' using errcode = 'P0002'; end if;
  if not p.is_open then raise exception 'The poll is closed' using errcode = '55000'; end if;
  if cardinality(given) > (case when p.kind = 'words' then 3 when p.is_many then cardinality(p.options) else 1 end) then
    raise exception 'Too many answers' using errcode = '23514';
  end if;
  if exists (select 1 from unnest(given) a where not (case p.kind
    when 'choice' then a ~ '^[0-5]$' and a::int < cardinality(p.options) when 'scale' then a ~ '^[1-5]$' else char_length(a) <= 30 end)) then
    raise exception 'Not an answer' using errcode = '23514';
  end if;
  if (select count(distinct a.voter) from showhands.answers a where a.poll_id = p.id and a.voter <> answer.voter) >= 2000 then
    raise exception 'The poll is full' using errcode = '54000';
  end if;
  delete from showhands.answers a where a.poll_id = p.id and a.voter = answer.voter;
  insert into showhands.answers (poll_id, voter, answer) select p.id, answer.voter, a from unnest(given) a;
end $$;

-- Sample data for someone trying the app without an account. Once each.
create function showhands.fill_demo(language text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  ar boolean := language = 'ar';
  made uuid;
  words text[];
begin
  if me is null then raise exception 'Sign in first' using errcode = '42501'; end if;
  if exists (select 1 from showhands.polls where owner_id = me) then return; end if;

  made := showhands.create_poll('words', case when ar then 'صف هذا الأسبوع في كلمة' else 'This week in one word?' end, '{}', false);
  words := case when ar then array['سريع','طويل','مثمر','متعب','سريع','جيد','قهوة','مثمر','سريع','هادئ','اجتماعات','اجتماعات','جيد','سريع','مطر','متعب','اجتماعات','أمل','جيد','مثمر','سريع']
    else array['fast','long','useful','tiring','fast','good','coffee','useful','fast','quiet','meetings','meetings','good','fast','rain','tiring','meetings','hopeful','good','useful','fast'] end;
  insert into showhands.answers (poll_id, voter, answer) select made, gen_random_uuid(), word from unnest(words) word;

  made := showhands.create_poll('scale', case when ar then 'هل نحن جاهزون للإطلاق؟' else 'How ready are we to launch?' end, '{}', false);
  insert into showhands.answers (poll_id, voter, answer) select made, gen_random_uuid(), score::text from unnest(array[3,4,4,5,2,4,3,5,4,3,4,1,4,5,3]) score;

  made := showhands.create_poll('choice', case when ar then 'أين نجتمع الربيع القادم؟' else 'Where do we meet next spring?' end,
    case when ar then array['على البحر', 'في الجبل', 'في المدينة', 'أونلاين'] else array['By the sea', 'In the mountains', 'In the city', 'Online'] end, false);
  insert into showhands.answers (poll_id, voter, answer) select made, gen_random_uuid(), choice::text from unnest(array[0,0,1,0,2,1,0,1,0,3,1,0,2,0,1,0,1,2,0]) choice;
end $$;

revoke execute on all functions in schema showhands from public;
grant execute on function showhands.get_poll, showhands.answer to anon, authenticated;
grant execute on function showhands.my_polls, showhands.create_poll, showhands.set_open, showhands.clear_poll, showhands.delete_poll, showhands.fill_demo to authenticated;
