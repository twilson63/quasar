import { redirect } from 'next/navigation';
import { agents } from '@/lib/mock-data';

export default function ObserveIndex() {
  // Redirect to the first agent
  const firstAgent = agents[0];
  redirect(`/observe/${firstAgent.id}`);
}