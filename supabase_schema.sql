-- Create a "users" table to store Clerk user data
create table if not exists users (
  id text primary key, -- Corresponds to Clerk User ID (e.g., user_2xyz...)
  email text,
  name text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Enable Row Level Security (RLS)
alter table users enable row level security;

-- Create a policy that allows the service role (used by our server action) full access
-- Note: 'service_role' key bypasses RLS by default, but it's good practice to be explicit if using authenticated clients later.

-- Allow users to read their own data
create policy "Users can read their own data"
  on users for select
  using (auth.uid() = id);

-- (Optional) If we want client-side updates (not used currently as we sync server-side)
-- create policy "Users can update their own data"
--   on users for update
--   using (auth.uid() = id);
