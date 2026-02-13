-- Create skins table
create table if not exists public.skins (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  title text not null default 'Untitled Skin',
  description text,
  model_type text not null default 'steve' check (model_type in ('steve', 'alex')),
  skin_data jsonb,
  image_path text,
  source_type text not null default 'manual' check (source_type in ('photo', 'text', 'manual', 'remix')),
  is_public boolean default false,
  tags text[] default '{}',
  likes_count integer default 0,
  downloads_count integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Indexes
create index skins_user_id_idx on public.skins(user_id);
create index skins_is_public_idx on public.skins(is_public) where is_public = true;
create index skins_created_at_idx on public.skins(created_at desc);

-- Enable RLS
alter table public.skins enable row level security;

-- Policies
create policy "Public skins are viewable by everyone"
  on public.skins for select
  using (is_public = true or auth.uid() = user_id);

create policy "Users can insert their own skins"
  on public.skins for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own skins"
  on public.skins for update
  using (auth.uid() = user_id);

create policy "Users can delete their own skins"
  on public.skins for delete
  using (auth.uid() = user_id);

-- Updated at trigger
create or replace function public.update_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger skins_updated_at
  before update on public.skins
  for each row execute procedure public.update_updated_at();
