export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          name: string | null
          email: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name?: string | null
          email: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string | null
          email?: string
          created_at?: string
          updated_at?: string
        }
      }
      friend_clusters: {
        Row: {
          id: string
          name: string
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          created_by: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          created_by?: string
          created_at?: string
          updated_at?: string
        }
      }
      cluster_members: {
        Row: {
          id: string
          cluster_id: string
          user_id: string
          created_at: string
        }
        Insert: {
          id?: string
          cluster_id: string
          user_id: string
          created_at?: string
        }
        Update: {
          id?: string
          cluster_id?: string
          user_id?: string
          created_at?: string
        }
      }
      events: {
        Row: {
          id: string
          title: string
          location: string | null
          date: string
          time: string | null
          price: number | null
          source_url: string
          image_url: string | null
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          location?: string | null
          date: string
          time?: string | null
          price?: number | null
          source_url: string
          image_url?: string | null
          created_by: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          location?: string | null
          date?: string
          time?: string | null
          price?: number | null
          source_url?: string
          image_url?: string | null
          created_by?: string
          created_at?: string
          updated_at?: string
        }
      }
      event_clusters: {
        Row: {
          id: string
          event_id: string
          friend_cluster_id: string
          created_at: string
        }
        Insert: {
          id?: string
          event_id: string
          friend_cluster_id: string
          created_at?: string
        }
        Update: {
          id?: string
          event_id?: string
          friend_cluster_id?: string
          created_at?: string
        }
      }
      commitments: {
        Row: {
          id: string
          user_id: string
          event_id: string
          status: 'pending' | 'confirmed' | 'auto_charged'
          opt_out_time: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          event_id: string
          status?: 'pending' | 'confirmed' | 'auto_charged'
          opt_out_time?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          event_id?: string
          status?: 'pending' | 'confirmed' | 'auto_charged'
          opt_out_time?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          type: string
          user_id: string
          event_id: string | null
          message: string
          read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          type: string
          user_id: string
          event_id?: string | null
          message: string
          read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          type?: string
          user_id?: string
          event_id?: string | null
          message?: string
          read?: boolean
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      commitment_status: 'pending' | 'confirmed' | 'auto_charged'
    }
  }
}

