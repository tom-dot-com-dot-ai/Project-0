'use client'

import { useState } from 'react'
import { formatDate, getTimeUntil } from '@/lib/utils'

// Mock events data
const mockEvents = [
  {
    id: '1',
    title: 'Berghain Friday',
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    location: 'Berlin, Germany',
    price: 25,
    confirmed: 3,
    pending: 1,
    friends: ['Tom', 'Sarah', 'Mike'],
  },
  {
    id: '2',
    title: 'Jazz Night at Blue Note',
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    location: 'New York, NY',
    price: 40,
    confirmed: 2,
    pending: 0,
    friends: ['Alex', 'Jordan'],
  },
  {
    id: '3',
    title: 'Rooftop Party',
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    location: 'London, UK',
    price: 15,
    confirmed: 4,
    pending: 2,
    friends: ['Tom', 'Sarah', 'Mike', 'Alex'],
  },
]

export function TimelineView() {
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null)

  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-charcoal/10"></div>
      
      {/* Events */}
      <div className="space-y-8">
        {mockEvents.map((event, idx) => {
          const eventDate = new Date(event.date)
          const timeUntil = getTimeUntil(eventDate)
          const totalAttendees = event.confirmed + event.pending
          const sizeMultiplier = Math.max(0.8, Math.min(1.5, totalAttendees / 3))
          
          return (
            <div
              key={event.id}
              className="relative flex items-start gap-6 group cursor-pointer"
              onClick={() => setSelectedEvent(selectedEvent === event.id ? null : event.id)}
            >
              {/* Timeline Dot */}
              <div className="relative z-10 flex-shrink-0">
                <div
                  className={`w-4 h-4 rounded-full border-2 transition-all duration-200 ${
                    event.confirmed > 0
                      ? 'bg-orange border-orange'
                      : 'bg-charcoal/20 border-charcoal/40'
                  }`}
                ></div>
              </div>

              {/* Event Card */}
              <div
                className={`flex-1 card transition-all duration-200 ${
                  selectedEvent === event.id ? 'ring-2 ring-orange shadow-lg' : 'hover:shadow-md'
                }`}
                style={{
                  transform: `scale(${sizeMultiplier})`,
                  transformOrigin: 'left center',
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold uppercase tracking-wider mb-2">
                      {event.title}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-sm text-charcoal/70 mb-3">
                      <span>📍 {event.location}</span>
                      <span>📅 {formatDate(eventDate)}</span>
                      <span>💰 ${event.price}</span>
                    </div>
                  </div>
                  {timeUntil !== 'Past' && (
                    <div className="bg-orange/10 text-orange px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                      {timeUntil}
                    </div>
                  )}
                </div>

                {/* Attendees */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {event.friends.slice(0, 3).map((friend, friendIdx) => (
                        <div
                          key={friendIdx}
                          className="w-8 h-8 rounded-full bg-charcoal/20 border-2 border-cream flex items-center justify-center text-xs font-semibold"
                        >
                          {friend[0]}
                        </div>
                      ))}
                      {event.friends.length > 3 && (
                        <div className="w-8 h-8 rounded-full bg-charcoal/10 border-2 border-cream flex items-center justify-center text-xs font-semibold">
                          +{event.friends.length - 3}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-green-600 font-semibold">{event.confirmed}</span>
                      <span className="text-charcoal/60">going</span>
                    </div>
                    {event.pending > 0 && (
                      <div className="flex items-center gap-2">
                        <span className="text-orange font-semibold">{event.pending}</span>
                        <span className="text-charcoal/60">pending</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Expand on click */}
                {selectedEvent === event.id && (
                  <div className="mt-4 pt-4 border-t border-charcoal/10">
                    <button className="btn-primary text-sm w-full">I&apos;m In</button>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

