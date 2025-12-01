import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Fetch events with related data
    const { data: events, error } = await supabase
      .from('events')
      .select(`
        *,
        commitments (
          *,
          user:users (*)
        ),
        event_clusters (
          *,
          friend_cluster:friend_clusters (*)
        ),
        created_by_user:users!events_created_by_fkey (*)
      `)
      .order('date', { ascending: true })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ events })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { title, location, date, time, price, source_url, image_url, friend_cluster_ids } = body

    // Create event
    const { data: event, error: eventError } = await supabase
      .from('events')
      .insert({
        title,
        location,
        date,
        time,
        price,
        source_url,
        image_url,
        created_by: user.id,
      })
      .select()
      .single()

    if (eventError) {
      return NextResponse.json({ error: eventError.message }, { status: 500 })
    }

    // Create event clusters
    if (friend_cluster_ids && friend_cluster_ids.length > 0) {
      const eventClusters = friend_cluster_ids.map((clusterId: string) => ({
        event_id: event.id,
        friend_cluster_id: clusterId,
      }))

      const { error: clusterError } = await supabase
        .from('event_clusters')
        .insert(eventClusters)

      if (clusterError) {
        return NextResponse.json({ error: clusterError.message }, { status: 500 })
      }
    }

    return NextResponse.json({ event }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

