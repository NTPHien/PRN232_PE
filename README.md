# Movie Manager (Next.js + Material UI + Supabase)

This is a minimal Next.js app to manage movies you want to watch.

Features implemented:
- List movies with title (required), genre, rating (1-5), poster image (URL)
- Search by title
- Filter by genre
- Sort by title or rating
- Add movie (title required)
- Edit movie
- Delete movie (with confirmation)

Tech stack:
- Next.js (pages router)
- Material UI for UI
- Supabase (Postgres) for the database and auth (optional)

Local setup
1. Copy `.env.local.sample` to `.env.local` and fill in your Supabase project URL and anon key.
2. Create the `movies` table in your Supabase project (SQL below).
3. Install and run:

```powershell
npm install; npm run dev
```

Open http://localhost:3000

Database schema (run in Supabase SQL editor):

```sql
create table public.movies (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  genre text,
  rating int,
  poster_url text,
  created_at timestamptz default now()
);
```

Notes on deployment
- Deploy to Vercel and add env vars in the project settings (NEXT_PUBLIC_SUPABASE_URL & NEXT_PUBLIC_SUPABASE_ANON_KEY).
- Use Supabase free tier for the database.

Files of interest
- `lib/supabaseClient.js` - Supabase client initialization
- `pages/index.js` - main movie list page
- `pages/add.js` - add movie
- `pages/edit/[id].js` - edit movie
- `components/MovieCard.js` - UI card for each movie

Report and submission
- Add your student ID and screenshot to a short .docx report as required by your assignment.
