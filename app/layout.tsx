import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cluster — The marketplace for going out with your friends',
  description: 'Organise events, track RSVPs, and never miss a night out with your crew.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

