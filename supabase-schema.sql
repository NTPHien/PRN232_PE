-- Supabase schema for Movie Manager
-- Run this in the Supabase SQL editor (https://app.supabase.com) for your project

-- Enable pgcrypto for gen_random_uuid()
create extension if not exists "pgcrypto";

-- Movies table
create table if not exists public.movies (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  genre text,
  rating smallint check (rating >= 1 and rating <= 5),
  poster_url text,
  poster_storage_path text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Trigger function to update updated_at on row update
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at := now();
  return new;
end;
$$ language plpgsql;

-- Drop existing trigger (if any) then create
drop trigger if exists set_updated_at on public.movies;
create trigger set_updated_at
before update on public.movies
for each row execute procedure public.set_updated_at();

-- Indexes to improve search/sort
-- Lowercase title index for efficient case-insensitive searches
create index if not exists idx_movies_title_lower on public.movies (lower(title));

-- (Optional) Full-text search GIN index on title (english)
-- Useful if you want to use to_tsvector/title searches
create index if not exists idx_movies_title_tsv on public.movies using gin (to_tsvector('english', coalesce(title, '')));

-- Sample data (you can remove these)
insert into public.movies (title, genre, rating, poster_url)
values
('The Shawshank Redemption', 'Drama', 5, 'https://example.com/posters/shawshank.jpg'),
('Inception', 'Sci-Fi', 5, 'https://example.com/posters/inception.jpg');

-- Notes:
-- 1) poster_url: stores an externally-hosted image URL.
-- 2) poster_storage_path: optional path if you upload images to Supabase Storage (e.g. "posters/<uuid>.jpg").
-- 3) If you use Supabase Storage, create a public bucket named 'posters' via the Supabase UI and set proper policies.
-- 4) Consider enabling Row Level Security (RLS) and creating appropriate policies for production.
