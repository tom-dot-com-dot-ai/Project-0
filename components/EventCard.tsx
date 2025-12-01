'use client'

import { Event } from '@/types'
import { formatDate, formatTime, getTimeUntil } from '@/lib/utils'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface EventCardProps {
  event: Event & {
    commitments?: Array<{
      user: { name: string | null; email: string }
      status: string
    }>
  }
  showRSVP?: boolean
  onRSVP?: (eventId: string) => void
}

export function EventCard({ event, showRSVP = false, onRSVP }: EventCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()
  const confirmedCount = event.commitments?.filter((c) => c.status === 'confirmed' || c.status === 'auto_charged').length || 0
  const pendingCount = event.commitments?.filter((c) => c.status === 'pending').length || 0
  const eventDate = new Date(event.date)
  const timeUntil = getTimeUntil(eventDate)

  const handleRSVP = async () => {
    if (onRSVP) {
      onRSVP(event.id)
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch(`/api/events/${event.id}/rsvp`, {
        method: 'POST',
      })

      if (!response.ok) {
        throw new Error('Failed to RSVP')
      }

      router.refresh()
    } catch (error) {
      console.error('Error RSVPing:', error)
      alert('Failed to RSVP. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div
      className="card hover:shadow-md transition-all duration-200 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex flex-col md:flex-row gap-6">
        {/* Event Image/Placeholder */}
        <div className="w-full md:w-48 h-48 bg-charcoal/5 rounded-card flex items-center justify-center flex-shrink-0">
          {event.image_url ? (
            <img src={event.image_url} alt={event.title} className="w-full h-full object-cover rounded-card" />
          ) : (
            <div className="text-charcoal/30 text-4xl font-bold">🎵</div>
          )}
        </div>

        {/* Event Details */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-2xl font-bold uppercase tracking-wider mb-2">{event.title}</h3>
              {event.location && (
                <p className="text-charcoal/70 mb-2 flex items-center gap-2">
                  <span>📍</span>
                  {event.location}
                </p>
              )}
            </div>
            {timeUntil !== 'Past' && (
              <div className="bg-orange/10 text-orange px-3 py-1 rounded-full text-sm font-semibold uppercase tracking-wide">
                {timeUntil}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-4 mb-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-charcoal/60">📅</span>
              <span className="font-medium">{formatDate(eventDate)}</span>
            </div>
            {event.time && (
              <div className="flex items-center gap-2">
                <span className="text-charcoal/60">🕐</span>
                <span className="font-medium">{event.time}</span>
              </div>
            )}
            {event.price && (
              <div className="flex items-center gap-2">
                <span className="text-charcoal/60">💰</span>
                <span className="font-medium">${event.price}</span>
              </div>
            )}
          </div>

          {/* Attendees */}
          {event.commitments && event.commitments.length > 0 && (
            <div className="mb-4">
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-green-600 font-semibold">{confirmedCount}</span>
                  <span className="text-charcoal/60">going</span>
                </div>
                {pendingCount > 0 && (
                  <div className="flex items-center gap-2">
                    <span className="text-orange font-semibold">{pendingCount}</span>
                    <span className="text-charcoal/60">pending</span>
                  </div>
                )}
              </div>
              {isHovered && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {event.commitments
                    .filter((c) => c.status === 'confirmed' || c.status === 'auto_charged')
                    .map((commitment, idx) => (
                      <div
                        key={idx}
                        className="bg-charcoal/5 px-2 py-1 rounded text-xs font-medium"
                      >
                        {commitment.user.name || commitment.user.email.split('@')[0]}
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-4 mt-4">
            {showRSVP && (
              <button
                onClick={handleRSVP}
                disabled={isSubmitting}
                className="btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : "I'm In"}
              </button>
            )}
            <Link
              href={event.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium tracking-wide uppercase text-charcoal/70 hover:text-orange transition-colors"
            >
              View Event →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

