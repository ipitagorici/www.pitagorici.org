import { PastEventDetails } from "../../_types/PastEventDetails";
import { api } from "../../_lib/apiRequest";
import PastEventListClient from "./PastEventListClient";
import { PastEventListContext } from "./PastEventListContext";

export default async function EventsList() {
  const dateComparer = (d1: Date, d2: Date) => d2.getTime() - d1.getTime()
  const events = (await api.get<PastEventDetails[]>("/past-events"))
    .toSorted((e1, e2) => dateComparer(new Date(e1.data), new Date(e2.data)))
  return (
    <PastEventListContext value={events}>
      <section className="px-10">
        <h1 className="text-5xl text-center mt-15">I nostri eventi</h1>
        <hr className="w-0 mx-auto py-5"/>
        {events.length > 0 ? <PastEventListClient /> : "Nessun evento trovato!"}
      </section>
    </PastEventListContext>
  );
}

export const dynamic = "force-dynamic";