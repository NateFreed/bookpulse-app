export interface EventType {
  id: string;
  name: string;
  duration: number; // minutes
  color: string;
  description: string;
  location: string;
}

export interface Booking {
  id: string;
  event_type_id: string;
  event_name: string;
  guest_name: string;
  guest_email: string;
  start_time: string;
  end_time: string;
  status: 'confirmed' | 'cancelled' | 'completed';
  notes: string;
}

export const STATUS_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  confirmed: { bg: 'bg-accent/15', text: 'text-accent', label: 'Confirmed' },
  cancelled: { bg: 'bg-danger/15', text: 'text-danger', label: 'Cancelled' },
  completed: { bg: 'bg-success/15', text: 'text-success', label: 'Completed' },
};

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}
