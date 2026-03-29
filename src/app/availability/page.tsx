'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

interface DaySchedule {
  enabled: boolean;
  start: string;
  end: string;
}

const DEFAULT_SCHEDULE: Record<string, DaySchedule> = {
  Monday: { enabled: true, start: '09:00', end: '17:00' },
  Tuesday: { enabled: true, start: '09:00', end: '17:00' },
  Wednesday: { enabled: true, start: '09:00', end: '17:00' },
  Thursday: { enabled: true, start: '09:00', end: '17:00' },
  Friday: { enabled: true, start: '09:00', end: '17:00' },
  Saturday: { enabled: false, start: '09:00', end: '17:00' },
  Sunday: { enabled: false, start: '09:00', end: '17:00' },
};

export default function AvailabilityPage() {
  const [schedule, setSchedule] = useState(DEFAULT_SCHEDULE);
  const [bufferTime, setBufferTime] = useState(15);

  function toggleDay(day: string) {
    setSchedule(prev => ({ ...prev, [day]: { ...prev[day], enabled: !prev[day].enabled } }));
  }

  function updateTime(day: string, field: 'start' | 'end', value: string) {
    setSchedule(prev => ({ ...prev, [day]: { ...prev[day], [field]: value } }));
  }

  function handleSave() {
    alert('Availability saved! (Demo mode)');
  }

  return (
    <>
      <Navbar />
      <div className="max-w-2xl mx-auto py-8 px-4 space-y-6">
        <h1 className="text-2xl font-bold text-foreground">Availability</h1>
        <p className="text-sm text-muted">Set when you&apos;re available for bookings.</p>

        <div className="glow-card p-6 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Weekly Hours</h2>
          {DAYS.map(day => {
            const s = schedule[day];
            return (
              <div key={day} className="flex items-center gap-4">
                <button
                  onClick={() => toggleDay(day)}
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                    s.enabled ? 'bg-accent border-accent' : 'border-border'
                  }`}
                >
                  {s.enabled && <span className="text-white text-xs">&#10003;</span>}
                </button>
                <span className={`w-24 text-sm ${s.enabled ? 'text-foreground' : 'text-muted'}`}>{day}</span>
                {s.enabled ? (
                  <div className="flex items-center gap-2">
                    <input type="time" value={s.start} onChange={e => updateTime(day, 'start', e.target.value)}
                      className="px-2 py-1.5 bg-surface-hover border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-accent" />
                    <span className="text-muted text-xs">to</span>
                    <input type="time" value={s.end} onChange={e => updateTime(day, 'end', e.target.value)}
                      className="px-2 py-1.5 bg-surface-hover border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-accent" />
                  </div>
                ) : (
                  <span className="text-xs text-muted">Unavailable</span>
                )}
              </div>
            );
          })}
        </div>

        <div className="glow-card p-6 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Buffer Time</h2>
          <p className="text-xs text-muted">Time between appointments to prepare.</p>
          <div className="flex gap-2">
            {[0, 5, 10, 15, 30].map(mins => (
              <button key={mins}
                onClick={() => setBufferTime(mins)}
                className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                  bufferTime === mins ? 'bg-accent text-white border-accent' : 'bg-surface border-border text-muted hover:border-accent/30'
                }`}>
                {mins === 0 ? 'None' : `${mins}m`}
              </button>
            ))}
          </div>
        </div>

        <button onClick={handleSave}
          className="w-full py-3 bg-accent hover:bg-accent-light rounded-xl font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:-translate-y-0.5">
          Save Availability
        </button>
      </div>
    </>
  );
}
