begin;

create table public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null check (status in ('artist-researcher', 'organisation', 'other')),
  wishes text[] not null,
  email text not null check (char_length(email) between 3 and 254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  message text not null default '' check (char_length(message) <= 5000),
  mode text not null check (mode in ('static', 'dynamic')),
  experiment text,
  participation text,
  source text not null default 'SYSTEM SELF' check (source = 'SYSTEM SELF'),
  constraint contact_wishes_for_status check (
    array_ndims(wishes) = 1 and cardinality(wishes) between 1 and 3
    and array_position(wishes, null) is null
    and wishes <@ case status
      when 'artist-researcher' then array['collaboration', 'membership', 'questions']
      when 'organisation' then array['collaboration', 'partnership', 'questions']
      else array['experiment', 'membership', 'questions'] end
    and (case when 'collaboration' = any(wishes) then 1 else 0 end
       + case when 'membership' = any(wishes) then 1 else 0 end
       + case when 'partnership' = any(wishes) then 1 else 0 end
       + case when 'experiment' = any(wishes) then 1 else 0 end
       + case when 'questions' = any(wishes) then 1 else 0 end) = cardinality(wishes)
  ),
  constraint contact_experiment_details check (
    case when 'experiment' = any(wishes) then
      experiment is not null and experiment = 'hacking-connection'
      and participation is not null and participation in ('couple', 'solo')
    else experiment is null and participation is null end
  ),
  constraint contact_dynamic_message check (mode <> 'dynamic' or char_length(btrim(message)) > 0)
);

comment on table public.contact_submissions is 'Contact requests submitted through the server API. Contains personal data; no browser access.';
comment on column public.contact_submissions.status is 'Selected profile: Artiste/Chercheur, Organisation or Autre.';
comment on column public.contact_submissions.wishes is 'All selected requests, using stable form identifiers.';
comment on column public.contact_submissions.participation is 'Selected participation format: Couple or Solo.';

create index contact_submissions_created_at_idx on public.contact_submissions (created_at desc);
create index contact_submissions_experiment_idx on public.contact_submissions (experiment, participation, created_at desc) where experiment is not null;

alter table public.contact_submissions enable row level security;
revoke all on table public.contact_submissions from public, anon, authenticated;
grant select, insert on table public.contact_submissions to service_role;

commit;
