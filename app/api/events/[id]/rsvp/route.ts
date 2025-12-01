import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = params

    // Check if commitment already exists
    const { data: existing } = await supabase
      .from('commitments')
      .select()
      .eq('user_id', user.id)
      .eq('event_id', id)
      .single()

    if (existing) {
      // Update existing commitment
      const { data, error } = await supabase
        .from('commitments')
        .update({
          status: 'pending',
          opt_out_time: null,
        })
        .eq('id', existing.id)
        .select()
        .single()

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
      }

      return NextResponse.json({ commitment: data })
    }

    // Create new commitment
    const { data, error } = await supabase
      .from('commitments')
      .insert({
        user_id: user.id,
        event_id: id,
        status: 'pending',
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ commitment: data }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

