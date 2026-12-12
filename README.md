# Wedding invitation (Next.js · Tailwind · Framer Motion)

```bash
npm install
npm run dev        # http://localhost:3000
```

## Customize
Everything lives in `src/config/wedding.ts`: names, parents, date/time, venue, Maps URL, dress code, story, timeline, gallery, RSVP deadline.
Put photos in `public/photos/` and list them in `gallery` (the included `.svg` files are placeholders).

## RSVP storage (Supabase)
```sql
create table rsvps (
  id bigint generated always as identity primary key,
  name text not null,
  attendance text not null check (attendance in ('yes','yes_plus_one','no')),
  message text,
  created_at timestamptz default now()
);
alter table rsvps enable row level security; -- the API uses the service-role key, so no public policy is needed
```
Copy `.env.example` to `.env.local` and fill in `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
Without them, local dev writes to `data/rsvps.jsonl`; production returns a clear "storage not configured" error rather than pretending to save.
