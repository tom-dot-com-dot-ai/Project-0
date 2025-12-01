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

    // Fetch friend clusters where user is a member
    const { data: clusters, error } = await supabase
      .from('friend_clusters')
      .select(`
        *,
        cluster_members (
          *,
          user:users (*)
        )
      `)
      .eq('cluster_members.user_id', user.id)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ clusters })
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
    const { name, member_ids } = body

    // Create friend cluster
    const { data: cluster, error: clusterError } = await supabase
      .from('friend_clusters')
      .insert({
        name,
        created_by: user.id,
      })
      .select()
      .single()

    if (clusterError) {
      return NextResponse.json({ error: clusterError.message }, { status: 500 })
    }

    // Add creator as member
    const members = [{ cluster_id: cluster.id, user_id: user.id }]

    // Add other members if provided
    if (member_ids && member_ids.length > 0) {
      member_ids.forEach((memberId: string) => {
        members.push({ cluster_id: cluster.id, user_id: memberId })
      })
    }

    const { error: membersError } = await supabase
      .from('cluster_members')
      .insert(members)

    if (membersError) {
      return NextResponse.json({ error: membersError.message }, { status: 500 })
    }

    return NextResponse.json({ cluster }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

