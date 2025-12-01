# Setup Guide

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up Supabase**
   - Go to [supabase.com](https://supabase.com) and create a new project
   - Wait for the project to be ready (takes ~2 minutes)
   - Go to **SQL Editor** in your Supabase dashboard
   - Copy and paste the entire contents of `supabase/schema.sql`
   - Click **Run** to execute the schema

3. **Get your Supabase credentials**
   - Go to **Settings** → **API** in your Supabase dashboard
   - Copy the **Project URL** (under "Project URL")
   - Copy the **anon/public key** (under "Project API keys")

4. **Create environment file**
   ```bash
   cp .env.example .env.local
   ```

5. **Fill in your environment variables**
   Open `.env.local` and add your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Creating Your First User

1. Click **Sign Up** on the homepage
2. Enter your name, email, and password
3. You'll be automatically logged in
4. The user record will be created in the database

## Testing the App

### Create a Friend Cluster
- Navigate to `/clusters` (you'll need to create this page or use the API)
- Create a cluster with a name
- Add friends to the cluster

### Create an Event
- Navigate to `/events`
- Click **+ New Event**
- Fill in event details
- Share with friend clusters

### RSVP to an Event
- View an event card
- Click **I'm In** button
- Your commitment will be tracked

## Database Schema Overview

The app uses the following main tables:

- **users** - User profiles (extends Supabase auth.users)
- **friend_clusters** - Groups of friends
- **cluster_members** - Links users to clusters
- **events** - Event information
- **event_clusters** - Links events to friend clusters
- **commitments** - User RSVPs (pending/confirmed/auto_charged)
- **notifications** - User notifications

All tables have Row Level Security (RLS) enabled for data protection.

## Troubleshooting

### "Unauthorized" errors
- Make sure you're logged in
- Check that RLS policies are set up correctly in Supabase
- Verify your Supabase credentials in `.env.local`

### Database connection issues
- Verify your `NEXT_PUBLIC_SUPABASE_URL` is correct
- Check that your Supabase project is active
- Ensure the schema has been run successfully

### Type errors
- Run `npm run build` to check for TypeScript errors
- Make sure all dependencies are installed: `npm install`

## Next Steps

- Integrate OpenAI for event parsing (see `app/api/events/parse/route.ts`)
- Add Stripe for payment processing
- Implement real-time notifications
- Add social sharing functionality

