"use client"
import { useEffect, useState } from "react";
import FullScreenSection from "../../_components/FullScreenSection";
import FutureEventCard from "../../_components/FutureEventCard";
import { FutureEvent } from "../../_types/FutureEvent";
import { api } from "../../_lib/apiRequest";

export default function EventiFuturi() {
  const [events, setEvents] = useState<FutureEvent[]>([]);
  useEffect(() => { 
    api.get<FutureEvent[]>("/next-events").then((evts) => {
      setEvents(evts);
    })
  }, []);

  const eventsList = (events.length > 0) ? events.map(evt => <FutureEventCard
    key={evt.id}
    eventInsight={evt} />) :
  <p className="text-center">Nulla per il momento!</p>
  
  return (
    <FullScreenSection className="mt-20 px-10 md:px-20 w-full lg:px-0 lg:mx-auto lg:w-[75%]">
      <h1 className="text-5xl mb-10 text-center">Eventi in programma</h1>
      <div className="flex flex-col gap-5">
        {eventsList}
      </div>
    </FullScreenSection>
  );
}
