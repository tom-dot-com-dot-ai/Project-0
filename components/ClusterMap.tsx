'use client'

import { useState } from 'react'
import { FriendClusterWithMembers } from '@/types'

// Mock data for demonstration
const mockClusters: FriendClusterWithMembers[] = [
  {
    id: '1',
    name: "Tom's Crew",
    created_by: 'user1',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    members: [
      { id: '1', name: 'Tom', email: 'tom@example.com', created_at: '', updated_at: '', cluster_member_id: '1' },
      { id: '2', name: 'Sarah', email: 'sarah@example.com', created_at: '', updated_at: '', cluster_member_id: '2' },
      { id: '3', name: 'Mike', email: 'mike@example.com', created_at: '', updated_at: '', cluster_member_id: '3' },
    ],
  },
  {
    id: '2',
    name: 'Weekend Warriors',
    created_by: 'user2',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    members: [
      { id: '4', name: 'Alex', email: 'alex@example.com', created_at: '', updated_at: '', cluster_member_id: '4' },
      { id: '5', name: 'Jordan', email: 'jordan@example.com', created_at: '', updated_at: '', cluster_member_id: '5' },
    ],
  },
]

const mockEvents = [
  { id: '1', clusterId: '1', title: 'Berghain Friday', attendees: 3, size: 80 },
  { id: '2', clusterId: '1', title: 'Jazz Night', attendees: 2, size: 60 },
  { id: '3', clusterId: '2', title: 'Rooftop Party', attendees: 2, size: 60 },
]

export function ClusterMap() {
  const [selectedCluster, setSelectedCluster] = useState<string | null>(null)

  return (
    <div className="relative w-full h-[500px] bg-cream-light rounded-card p-8 overflow-hidden">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 400">
        {/* Cluster Bubbles */}
        {mockClusters.map((cluster, idx) => {
          const x = 150 + (idx % 2) * 400
          const y = 200
          const size = 100 + cluster.members.length * 10
          
          return (
            <g key={cluster.id}>
              <circle
                cx={x}
                cy={y}
                r={size}
                fill={selectedCluster === cluster.id ? '#FF5A2B' : '#121212'}
                fillOpacity={selectedCluster === cluster.id ? 0.2 : 0.1}
                stroke={selectedCluster === cluster.id ? '#FF5A2B' : '#121212'}
                strokeWidth={2}
                className="cursor-pointer transition-all duration-300"
                onClick={() => setSelectedCluster(selectedCluster === cluster.id ? null : cluster.id)}
              />
              <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-sm font-bold uppercase tracking-wide fill-charcoal pointer-events-none"
                fontSize="14"
              >
                {cluster.name}
              </text>
              
              {/* Event Bubbles Orbiting */}
              {mockEvents
                .filter((e) => e.clusterId === cluster.id)
                .map((event, eventIdx) => {
                  const angle = (eventIdx * 120) * (Math.PI / 180)
                  const orbitRadius = size + 60
                  const eventX = x + Math.cos(angle) * orbitRadius
                  const eventY = y + Math.sin(angle) * orbitRadius
                  
                  return (
                    <g key={event.id}>
                      <line
                        x1={x}
                        y1={y}
                        x2={eventX}
                        y2={eventY}
                        stroke="#C9C6C3"
                        strokeWidth={1}
                        strokeDasharray="4,4"
                        opacity={0.3}
                      />
                      <circle
                        cx={eventX}
                        cy={eventY}
                        r={event.size / 2}
                        fill="#FF5A2B"
                        fillOpacity={0.3}
                        stroke="#FF5A2B"
                        strokeWidth={2}
                        className="cursor-pointer hover:fill-opacity-50 transition-all duration-200"
                      />
                      <text
                        x={eventX}
                        y={eventY}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="text-xs font-semibold fill-charcoal pointer-events-none"
                        fontSize="10"
                      >
                        {event.attendees}
                      </text>
                    </g>
                  )
                })}
            </g>
          )
        })}
      </svg>
      
      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-cream/90 backdrop-blur-sm rounded-card p-4 border border-charcoal/10">
        <p className="text-xs font-semibold uppercase tracking-wide mb-2">Legend</p>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-charcoal/20 border border-charcoal"></div>
            <span>Friend Cluster</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-orange/30 border border-orange"></div>
            <span>Event</span>
          </div>
        </div>
      </div>
    </div>
  )
}

