'use client';

import Tutorial, { TutorialStep } from './Tutorial';

const steps: TutorialStep[] = [
  {
    title: 'Your Booking Page',
    description: 'Share your personal booking link with clients. They pick a time that works — no back-and-forth emails. Your calendar stays in sync.',
  },
  {
    title: 'Set Your Availability',
    description: 'Define your working hours, set buffer time between meetings, and create different event types (discovery calls, consultations, strategy sessions).',
  },
  {
    title: 'Never Miss a Meeting',
    description: 'Upgrade to Pro for automatic email and SMS reminders, Google Calendar sync, and custom branding on your booking page.',
  },
];

export default function AppTutorial() {
  return <Tutorial appName="BookPulse" steps={steps} accentColor="bg-accent" />;
}
