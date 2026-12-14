export type Category = 'food' | 'drink' | 'sight' | 'shopping' | 'show' | 'experience' | 'hotel' | 'transport';
export type BookingStatus = 'idea' | 'open' | 'booked' | 'cancelled';

export type DayRow = { id?: string; slug: string; date: string; city: string; base: string | null; title: string; energy: string | null };
export type PlaceRow = {
  id?: string; slug: string; name: string; category: Category; city: string | null; neighborhood: string | null;
  lat: number | null; lng: number | null; url: string | null; hours_checked_on: string | null; heights: boolean;
  needs_booking: boolean; booking_opens_on: string | null; est_cost_jpy: number | null; notes: string | null;
};
export type StopRow = {
  id?: string; slug: string; day_id?: string; day_slug: string; place_id?: string | null; title: string;
  start_time: string | null; duration_min: number | null; position: number; notes: string | null; user_edited?: boolean;
};
export type BookingRow = {
  id?: string; slug: string; title: string; status: BookingStatus; opens_on: string | null; opens_label: string | null;
  confirmation: string | null; pay: 'cash' | 'points' | null; program: string | null; points: number | null;
  cost_jpy: number | null; cost_usd: number | null; notes: string | null; user_edited?: boolean;
};
export type QuestRow = { id?: string; slug: string; title: string; points: 1 | 3 | 5; day_slug: string | null; day_id?: string | null; done_at?: string | null };
