import { redirect } from 'next/navigation';

// The proxy sends signed-in visitors to Today during the trip; this is the fallback.
export default function Home() {
  redirect('/plan');
}
