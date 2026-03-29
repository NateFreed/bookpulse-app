'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import AppTutorial from '@/components/AppTutorial';
import PulseSuiteCrossSell from '@/components/PulseSuiteCrossSell';
import { getUser } from '@/lib/auth';
import { STATUS_STYLES, formatTime, formatDate } from '@/lib/types';
import type { Booking, EventType } from '@/lib/types';

const MOCK_EVENT_TYPES: EventType[] = [
  { id: '1', name: '15-Min Discovery Call', duration: 15, color: '#f97316', description: 'Quick intro call', location: 'Zoom' },
  { id: '2', name: '30-Min Consultation', duration: 30, color: '#3b82f6', description: 'In-depth discussion', location: 'Google Meet' },
  { id: '3', name: '60-Min Strategy Session', duration: 60, color: '#8b5cf6', description: 'Full strategy deep-dive', location: 'In person' },
];

const MOCK_BOOKINGS: Booking[] = [
  { id: '1', event_type_id: '1', event_name: '15-Min Discovery Call', guest_name: 'Sarah Johnson', guest_email: 'sarah@example.com', start_time: '2026-03-30T10:00:00', end_time: '2026-03-30T10:15:00', status: 'confirmed', notes: '' },
  { id: '2', event_type_id: '2', event_name: '30-Min Consultation', guest_name: 'Mike Chen', guest_email: 'mike@techstart.io', start_time: '2026-03-30T14:00:00', end_time: '2026-03-30T14:30:00', status: 'confirmed', notes: 'Wants to discuss rebrand' },
  { id: '3', event_type_id: '3', event_name: '60-Min Strategy Session', guest_name: 'Lisa Park', guest_email: 'lisa@greenevents.com', start_time: '2026-03-31T09:00:00', end_time: '2026-03-31T10:00:00', status: 'confirmed', notes: '' },
  { id: '4', event_type_id: '1', event_name: '15-Min Discovery Call', guest_name: 'David Brown', guest_email: 'david@example.com', start_time: '2026-03-28T11:00:00', end_time: '2026-03-28T11:15:00', status: 'completed', notes: '' },
];

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function init() {
      try { await getUser(); } catch {} finally { setLoading(false); }
    }
    init();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center py-20"><div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" /></div>;
  }

  const upcoming = MOCK_BOOKINGS.filter(b => b.status === 'confirmed');
  const completed = MOCK_BOOKINGS.filter(b => b.status === 'completed');

  return (
    <>
      <Navbar />
      <AppTutorial />
      <div className="max-w-4xl mx-auto py-8 px-4 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <button className="px-4 py-2 bg-surface border border-border rounded-xl text-sm text-muted hover:text-foreground transition-colors"
            onClick={() => navigator.clipboard.writeText('https://bookpulse.pages.dev/book/your-name')}>
            Copy Booking Link
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="glow-card p-4 text-center">
            <div className="text-2xl font-bold text-foreground">{upcoming.length}</div>
            <div className="text-xs text-muted">Upcoming</div>
          </div>
          <div className="glow-card p-4 text-center">
            <div className="text-2xl font-bold text-success">{completed.length}</div>
            <div className="text-xs text-muted">Completed</div>
          </div>
          <div className="glow-card p-4 text-center">
            <div className="text-2xl font-bold text-accent">{MOCK_EVENT_TYPES.length}</div>
            <div className="text-xs text-muted">Event Types</div>
          </div>
          <div className="glow-card p-4 text-center">
            <div className="text-2xl font-bold text-foreground">92%</div>
            <div className="text-xs text-muted">Show Rate</div>
          </div>
        </div>

        {/* Event Types */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted mb-3">Your Event Types</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {MOCK_EVENT_TYPES.map(et => (
              <div key={et.id} className="glow-card p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: et.color }} />
                  <h3 className="text-sm font-semibold text-foreground">{et.name}</h3>
                </div>
                <p className="text-xs text-muted">{et.duration} min &middot; {et.location}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming bookings */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted mb-3">Upcoming Bookings</h2>
          <div className="space-y-2">
            {MOCK_BOOKINGS.map((booking) => {
              const style = STATUS_STYLES[booking.status];
              return (
                <div key={booking.id} className="glow-card p-4 flex items-center gap-4">
                  <div className="text-center min-w-[60px]">
                    <div className="text-xs text-muted">{formatDate(booking.start_time)}</div>
                    <div className="text-sm font-bold text-foreground">{formatTime(booking.start_time)}</div>
                  </div>
                  <div className="w-px h-10 bg-border" />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-foreground truncate">{booking.event_name}</h3>
                    <p className="text-xs text-muted">{booking.guest_name} &middot; {booking.guest_email}</p>
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${style.bg} ${style.text}`}>
                    {style.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upgrade CTA */}
        <Link href="/upgrade" className="glow-card p-4 flex items-center gap-4 !border-accent/30 block">
          <div className="w-8 h-8 bg-accent-glow rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-accent text-lg">&#9733;</span>
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-foreground">Upgrade to Pro</h3>
            <p className="text-xs text-muted">Unlimited event types, calendar sync, auto reminders — $8/mo</p>
          </div>
          <span className="text-accent text-sm font-medium">Upgrade &rarr;</span>
        </Link>

        <PulseSuiteCrossSell />
      </div>
    </>
  );
}
