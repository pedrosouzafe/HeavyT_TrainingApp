

create table if not exists custom_workouts (
  id         uuid        default gen_random_uuid() primary key,
  user_id    uuid        references auth.users(id) on delete cascade not null,
  name       text        not null,
  tags       text[]      default array[]::text[],
  exercises  jsonb       default '[]'::jsonb,
  created_at timestamptz default now()
);

alter table custom_workouts enable row level security;

create policy "Users can manage their own workouts"
  on custom_workouts
  for all
  using  (auth.uid() = user_id)
  with check (auth.uid() = user_id);
