-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT,
  email TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Friend Clusters table
CREATE TABLE IF NOT EXISTS public.friend_clusters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  created_by UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Cluster Members (many-to-many relationship)
CREATE TABLE IF NOT EXISTS public.cluster_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  cluster_id UUID NOT NULL REFERENCES public.friend_clusters(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(cluster_id, user_id)
);

-- Events table
CREATE TABLE IF NOT EXISTS public.events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  location TEXT,
  date DATE NOT NULL,
  time TIME,
  price DECIMAL(10, 2),
  source_url TEXT NOT NULL,
  image_url TEXT,
  created_by UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Event Clusters (links events to friend clusters)
CREATE TABLE IF NOT EXISTS public.event_clusters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
  friend_cluster_id UUID NOT NULL REFERENCES public.friend_clusters(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(event_id, friend_cluster_id)
);

-- Commitments table
CREATE TABLE IF NOT EXISTS public.commitments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'auto_charged')),
  opt_out_time TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, event_id)
);

-- Notifications table
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type TEXT NOT NULL,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  event_id UUID REFERENCES public.events(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_cluster_members_user_id ON public.cluster_members(user_id);
CREATE INDEX IF NOT EXISTS idx_cluster_members_cluster_id ON public.cluster_members(cluster_id);
CREATE INDEX IF NOT EXISTS idx_events_created_by ON public.events(created_by);
CREATE INDEX IF NOT EXISTS idx_events_date ON public.events(date);
CREATE INDEX IF NOT EXISTS idx_event_clusters_event_id ON public.event_clusters(event_id);
CREATE INDEX IF NOT EXISTS idx_event_clusters_cluster_id ON public.event_clusters(friend_cluster_id);
CREATE INDEX IF NOT EXISTS idx_commitments_user_id ON public.commitments(user_id);
CREATE INDEX IF NOT EXISTS idx_commitments_event_id ON public.commitments(event_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON public.notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_read ON public.notifications(read);

-- Enable Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.friend_clusters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cluster_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_clusters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.commitments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- RLS Policies for Users
CREATE POLICY "Users can view their own profile"
  ON public.users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.users FOR UPDATE
  USING (auth.uid() = id);

-- RLS Policies for Friend Clusters
CREATE POLICY "Users can view clusters they're members of"
  ON public.friend_clusters FOR SELECT
  USING (
    created_by = auth.uid() OR
    id IN (SELECT cluster_id FROM public.cluster_members WHERE user_id = auth.uid())
  );

CREATE POLICY "Users can create clusters"
  ON public.friend_clusters FOR INSERT
  WITH CHECK (created_by = auth.uid());

CREATE POLICY "Users can update clusters they created"
  ON public.friend_clusters FOR UPDATE
  USING (created_by = auth.uid());

-- RLS Policies for Cluster Members
CREATE POLICY "Users can view members of their clusters"
  ON public.cluster_members FOR SELECT
  USING (
    cluster_id IN (
      SELECT id FROM public.friend_clusters 
      WHERE created_by = auth.uid() OR 
      id IN (SELECT cluster_id FROM public.cluster_members WHERE user_id = auth.uid())
    )
  );

CREATE POLICY "Cluster creators can add members"
  ON public.cluster_members FOR INSERT
  WITH CHECK (
    cluster_id IN (SELECT id FROM public.friend_clusters WHERE created_by = auth.uid())
  );

-- RLS Policies for Events
CREATE POLICY "Users can view all events"
  ON public.events FOR SELECT
  USING (true);

CREATE POLICY "Users can create events"
  ON public.events FOR INSERT
  WITH CHECK (created_by = auth.uid());

CREATE POLICY "Users can update events they created"
  ON public.events FOR UPDATE
  USING (created_by = auth.uid());

-- RLS Policies for Event Clusters
CREATE POLICY "Users can view event clusters"
  ON public.event_clusters FOR SELECT
  USING (true);

CREATE POLICY "Users can create event clusters"
  ON public.event_clusters FOR INSERT
  WITH CHECK (
    event_id IN (SELECT id FROM public.events WHERE created_by = auth.uid())
  );

-- RLS Policies for Commitments
CREATE POLICY "Users can view commitments for events they can see"
  ON public.commitments FOR SELECT
  USING (true);

CREATE POLICY "Users can create their own commitments"
  ON public.commitments FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update their own commitments"
  ON public.commitments FOR UPDATE
  USING (user_id = auth.uid());

-- RLS Policies for Notifications
CREATE POLICY "Users can view their own notifications"
  ON public.notifications FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Users can update their own notifications"
  ON public.notifications FOR UPDATE
  USING (user_id = auth.uid());

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_friend_clusters_updated_at BEFORE UPDATE ON public.friend_clusters
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON public.events
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_commitments_updated_at BEFORE UPDATE ON public.commitments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

