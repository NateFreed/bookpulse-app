'use client';

import { useState } from 'react';
import Link from 'next/link';

const EVENT_TYPES = [
  { id: '1', name: '15-Min Discovery Call', duration: 15, description: 'Quick intro call to see if we\'re a fit', location: 'Zoom' },
  { id: '2', name: '30-Min Consultation', duration: 30, description: 'In-depth discussion about your project', location: 'Google Meet' },
  { id: '3', name: '60-Min Strategy Session', duration: 60, description: 'Full strategy deep-dive with action plan', location: 'In person' },
];

const AVAILABLE_TIMES = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM'];

export default function BookPage() {
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [step, setStep] = useState<'event' | 'datetime' | 'confirm' | 'done'>('event');

  const event = EVENT_TYPES.find(e => e.id === selectedEvent);

  function handleBook() {
    setStep('done');
  }

  return (
    <main className="min-h-screen bg-background">
      <nav className="border-b border-border px-6 py-3 flex items-center justify-between">
        <span className="text-xl font-bold tracking-tight">
          <span className="bg-gradient-to-r from-accent-light to-accent bg-clip-text text-transparent">Book</span>
          <span className="text-foreground">Pulse</span>
        </span>
        <Link href="/auth/login" className="text-sm text-muted hover:text-foreground transition-colors">Sign In</Link>
      </nav>

      <div className="max-w-2xl mx-auto py-12 px-4">
        {step === 'done' ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">&#10003;</div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Booking Confirmed!</h1>
            <p className="text-muted mb-2">You&apos;re booked for <strong className="text-foreground">{event?.name}</strong></p>
            <p className="text-sm text-muted">{selectedDate} at {selectedTime}</p>
            <p className="text-sm text-muted mt-1">A confirmation email has been sent to {email}</p>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-foreground mb-2">Book a time</h1>
            <p className="text-muted mb-8">Select an event type, pick a date and time, and you&apos;re all set.</p>

            {step === 'event' && (
              <div className="space-y-3">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted mb-3">Choose an event</h2>
                {EVENT_TYPES.map(et => (
                  <button
                    key={et.id}
                    onClick={() => { setSelectedEvent(et.id); setStep('datetime'); }}
                    className="glow-card p-5 w-full text-left hover:border-accent/30 transition-all"
                  >
                    <h3 className="text-lg font-semibold text-foreground mb-1">{et.name}</h3>
                    <p className="text-sm text-muted">{et.duration} min &middot; {et.location}</p>
                    <p className="text-xs text-muted/60 mt-1">{et.description}</p>
                  </button>
                ))}
              </div>
            )}

            {step === 'datetime' && (
              <div className="space-y-6">
                <button onClick={() => setStep('event')} className="text-sm text-accent hover:text-accent-light transition-colors">&larr; Back</button>
                <div className="glow-card p-4 flex items-center gap-3">
                  <div className="w-1 h-10 bg-accent rounded-full" />
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{event?.name}</h3>
                    <p className="text-xs text-muted">{event?.duration} min &middot; {event?.location}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm text-muted block mb-2">Select a date</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={e => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="px-4 py-3 bg-surface border border-border rounded-xl text-foreground focus:outline-none focus:border-accent w-full"
                  />
                </div>
                {selectedDate && (
                  <div>
                    <label className="text-sm text-muted block mb-2">Available times</label>
                    <div className="grid grid-cols-3 gap-2">
                      {AVAILABLE_TIMES.map(time => (
                        <button
                          key={time}
                          onClick={() => { setSelectedTime(time); setStep('confirm'); }}
                          className={`py-2.5 rounded-xl text-sm font-medium border transition-all ${
                            selectedTime === time
                              ? 'bg-accent text-white border-accent'
                              : 'bg-surface border-border text-foreground hover:border-accent/30'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {step === 'confirm' && (
              <div className="space-y-6">
                <button onClick={() => setStep('datetime')} className="text-sm text-accent hover:text-accent-light transition-colors">&larr; Back</button>
                <div className="glow-card p-4">
                  <h3 className="text-sm font-semibold text-foreground">{event?.name}</h3>
                  <p className="text-xs text-muted">{selectedDate} at {selectedTime} &middot; {event?.duration} min</p>
                </div>
                <div className="space-y-4">
                  <input type="text" placeholder="Your name" value={name} onChange={e => setName(e.target.value)} required
                    className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent" />
                  <input type="email" placeholder="Your email" value={email} onChange={e => setEmail(e.target.value)} required
                    className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent" />
                  <button onClick={handleBook} disabled={!name || !email}
                    className="w-full py-3 bg-accent hover:bg-accent-light rounded-xl font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:-translate-y-0.5 disabled:opacity-50">
                    Confirm Booking
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
