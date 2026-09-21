import EventDetailsClient from './EventDetailsClient'
import { EventContext } from './EventContext';
import { api } from '@/src/app/_lib/apiRequest';
import { PastEventDetails } from '@/src/app/_types/PastEventDetails';

export default async function EventDetails({ params }: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  const event = await api.get<PastEventDetails>("/past-event/" + slug)
  return <EventContext value={event}>
    <EventDetailsClient />
  </EventContext>
}

export const dynamic = "force-dynamic";