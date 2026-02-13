-- Create storage buckets
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('skins', 'skins', true, 1048576, array['image/png']),
  ('photos', 'photos', false, 5242880, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do nothing;

-- Skins bucket policies (public read, authenticated write own files)
create policy "Public skin images are viewable by everyone"
  on storage.objects for select
  using (bucket_id = 'skins');

create policy "Users can upload skin images"
  on storage.objects for insert
  with check (
    bucket_id = 'skins'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users can update their own skin images"
  on storage.objects for update
  using (
    bucket_id = 'skins'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users can delete their own skin images"
  on storage.objects for delete
  using (
    bucket_id = 'skins'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

-- Photos bucket policies (private, only owner)
create policy "Users can view their own photos"
  on storage.objects for select
  using (
    bucket_id = 'photos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users can upload photos"
  on storage.objects for insert
  with check (
    bucket_id = 'photos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users can delete their own photos"
  on storage.objects for delete
  using (
    bucket_id = 'photos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );
