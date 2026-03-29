'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';

export default function SettingsPage() {
  const [displayName, setDisplayName] = useState('');
  const [bookingSlug, setBookingSlug] = useState('');
  const [timezone, setTimezone] = useState(Intl.DateTimeFormat().resolvedOptions().timeZone);

  function handleSave() {
    alert('Settings saved! (Demo mode)');
  }

  return (
    <>
      <Navbar />
      <div className="max-w-2xl mx-auto py-8 px-4 space-y-6">
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>

        <div className="glow-card p-6 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Profile</h2>
          <input type="text" placeholder="Display name" value={displayName} onChange={e => setDisplayName(e.target.value)}
            className="w-full px-4 py-3 bg-surface-hover border border-border rounded-xl text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent" />
          <div>
            <label className="text-xs text-muted block mb-1">Booking URL</label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted">bookpulse.pages.dev/book/</span>
              <input type="text" placeholder="your-name" value={bookingSlug} onChange={e => setBookingSlug(e.target.value)}
                className="flex-1 px-3 py-2 bg-surface-hover border border-border rounded-xl text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent" />
            </div>
          </div>
        </div>

        <div className="glow-card p-6 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Timezone</h2>
          <input type="text" value={timezone} onChange={e => setTimezone(e.target.value)}
            className="w-full px-4 py-3 bg-surface-hover border border-border rounded-xl text-foreground focus:outline-none focus:border-accent" />
        </div>

        <button onClick={handleSave}
          className="w-full py-3 bg-accent hover:bg-accent-light rounded-xl font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:-translate-y-0.5">
          Save Settings
        </button>
      </div>
    </>
  );
}
