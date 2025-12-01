# Cluster

**The marketplace for going out with your friends.**

Cluster is a sleek, social-first event companion built to make organising nights out effortless, accountable, and fun.

## Features

- 🎯 **One-Click Sharing** - Paste a link, AI parses the details, share with your clusters
- ✅ **Accountability** - RSVP tracking with auto-commit logic
- 👥 **Friend Clusters** - Organize your friends into groups for easy event sharing
- 📅 **Visual Discovery** - See all your friends' events in one place
- ⏰ **Auto-Commit** - Set countdown timers for automatic ticket purchases

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database & Auth:** Supabase
- **Deployment:** Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- A Supabase account and project

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd cluster
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to SQL Editor and run the schema from `supabase/schema.sql`
   - Copy your project URL and anon key

4. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

5. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000)**

## Project Structure

```
cluster/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # React components
│   ├── EventCard.tsx      # Event display component
│   ├── ClusterMap.tsx    # Visual cluster map
│   ├── TimelineView.tsx  # Timeline view
│   ├── LoginForm.tsx     # Login form
│   └── SignupForm.tsx    # Signup form
├── lib/                   # Utilities
│   ├── supabase/         # Supabase clients
│   └── utils.ts          # Helper functions
├── types/                 # TypeScript types
│   ├── database.types.ts # Database schema types
│   └── index.ts          # Shared types
├── supabase/             # Database setup
│   └── schema.sql        # Database schema
└── public/               # Static assets
```

## Database Schema

The app uses the following main tables:

- **users** - User profiles (extends Supabase auth)
- **friend_clusters** - Friend groups
- **cluster_members** - Many-to-many relationship between users and clusters
- **events** - Event details
- **event_clusters** - Links events to friend clusters
- **commitments** - User RSVPs and commitments
- **notifications** - User notifications

See `supabase/schema.sql` for the complete schema with RLS policies.

## Design System

The app follows a minimal, nightlife-inspired design:

- **Colors:**
  - Cream (#FAF7F2) - Background
  - Charcoal (#121212) - Text & primary contrast
  - Orange (#FF5A2B) - Accent & CTAs

- **Typography:**
  - Geometric sans-serif with wide letter spacing
  - Uppercase for headings and important text
  - Tight line height, generous letter spacing

- **Components:**
  - Rounded cards (12px radius)
  - Smooth micro-animations
  - High whitespace, minimal ornamentation

## API Routes

- `GET /api/events` - Fetch all events
- `POST /api/events` - Create a new event
- `POST /api/events/[id]/rsvp` - RSVP to an event
- `POST /api/events/parse` - Parse event details from URL (AI integration)
- `GET /api/clusters` - Fetch friend clusters
- `POST /api/clusters` - Create a new friend cluster

## Future Enhancements

- [ ] OpenAI integration for event parsing
- [ ] Stripe integration for auto-purchase
- [ ] Real-time notifications
- [ ] Social sharing (WhatsApp, iMessage, Instagram DM)
- [ ] Event discovery feed
- [ ] In-app messaging
- [ ] Native ticketing API integration

## Contributing

This is a private project. For questions or suggestions, please contact the project maintainer.

## License

Private - All rights reserved

---

**Cluster** - The marketplace for going out with your friends.

