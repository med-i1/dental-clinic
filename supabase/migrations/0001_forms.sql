-- Tables for the website's booking and contact forms.
-- Run in the Supabase SQL editor (or `supabase db push`).
--
-- Security model: Row Level Security is ON and there are NO policies, so the public
-- anon key can neither read nor write these tables. Only the server (API routes using
-- SUPABASE_SERVICE_ROLE_KEY, which bypasses RLS) inserts rows. Clinic staff read them
-- in the Supabase dashboard. Never expose the service-role key to the browser.

create table if not exists public.appointment_requests (
  id              uuid primary key,
  created_at      timestamptz not null default now(),
  full_name       text not null check (char_length(full_name) between 2 and 80),
  phone           text not null check (phone ~ '^\+[1-9][0-9]{7,14}$'),
  service         text not null check (char_length(service) <= 60),
  preferred_date  date not null,
  preferred_time  text not null check (preferred_time in ('morning', 'afternoon', 'evening', 'any')),
  notes           text check (char_length(notes) <= 600),
  locale          text not null default 'ar' check (locale in ('ar', 'en')),
  status          text not null default 'new' check (status in ('new', 'contacted', 'confirmed', 'cancelled', 'no_show'))
);

create index if not exists appointment_requests_created_at_idx on public.appointment_requests (created_at desc);
create index if not exists appointment_requests_status_idx on public.appointment_requests (status) where status = 'new';

create table if not exists public.contact_messages (
  id          uuid primary key,
  created_at  timestamptz not null default now(),
  full_name   text not null check (char_length(full_name) between 2 and 80),
  phone       text not null check (phone ~ '^\+[1-9][0-9]{7,14}$'),
  email       text check (char_length(email) <= 160),
  message     text not null check (char_length(message) between 10 and 2000),
  locale      text not null default 'ar' check (locale in ('ar', 'en')),
  handled     boolean not null default false
);

create index if not exists contact_messages_created_at_idx on public.contact_messages (created_at desc);

alter table public.appointment_requests enable row level security;
alter table public.contact_messages enable row level security;

-- Belt and braces: remove any table privileges from the public roles.
revoke all on public.appointment_requests from anon, authenticated;
revoke all on public.contact_messages from anon, authenticated;
