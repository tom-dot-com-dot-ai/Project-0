import { Database } from './database.types'

export type User = Database['public']['Tables']['users']['Row']
export type FriendCluster = Database['public']['Tables']['friend_clusters']['Row']
export type Event = Database['public']['Tables']['events']['Row']
export type EventCluster = Database['public']['Tables']['event_clusters']['Row']
export type Commitment = Database['public']['Tables']['commitments']['Row']
export type Notification = Database['public']['Tables']['notifications']['Row']

export type EventWithDetails = Event & {
  commitments: (Commitment & { user: User })[]
  event_clusters: (EventCluster & { friend_cluster: FriendCluster })[]
  created_by_user: User
}

export type FriendClusterWithMembers = FriendCluster & {
  members: (User & { cluster_member_id: string })[]
}

