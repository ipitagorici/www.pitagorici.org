"use client"
import { useContext } from "react";
import { PastEventListContext } from "./PastEventListContext";
import EventCard from "../../_components/EventCard";

export default function PastEventListClient() {
  const events = useContext(PastEventListContext)
  return <section
    className="px-10 gap-4 w-full md:mx-auto md:px-0 grid grid-cols-1 2xl:grid-cols-2 xl:gap-5 md:w-[75%]"
  >
    {events.map((evt) => <EventCard className="m-auto" mostRecent={evt === events[0]} key={evt.id} eventInsight={evt} />)}
  </section>
}