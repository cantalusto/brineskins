-- Create chat sessions table
create table if not exists public.chat_sessions (
  id uuid default gen_random_uuid() primary key,
  skin_id uuid references public.skins on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  messages jsonb[] default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Indexes
create index chat_sessions_skin_id_idx on public.chat_sessions(skin_id);
create index chat_sessions_user_id_idx on public.chat_sessions(user_id);

-- Enable RLS
alter table public.chat_sessions enable row level security;

-- Policies
create policy "Users can view their own chat sessions"
  on public.chat_sessions for select
  using (auth.uid() = user_id);

create policy "Users can insert their own chat sessions"
  on public.chat_sessions for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own chat sessions"
  on public.chat_sessions for update
  using (auth.uid() = user_id);

create policy "Users can delete their own chat sessions"
  on public.chat_sessions for delete
  using (auth.uid() = user_id);

create trigger chat_sessions_updated_at
  before update on public.chat_sessions
  for each row execute procedure public.update_updated_at();
