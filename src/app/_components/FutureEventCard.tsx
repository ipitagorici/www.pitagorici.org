"use client";
import Image from "next/image";
import { CalendarClockIcon, MapIcon, NotebookPenIcon } from "lucide-react";
import { FutureEvent } from "../_types/FutureEvent";
import { cn } from "../_lib/utils";

type FutureEventCardProps = React.ComponentProps<'article'> & { eventInsight: FutureEvent }

export default function FutureEventCard(props: FutureEventCardProps) {
  const { eventInsight, className, ...articleProps } = props;
  const DEFAULT_SIZE = 1000;
  return (
    <article className={cn(className, "w-full flex flex-col xl:flex-row")} {...articleProps}>
      <div className="bg-black xl:min-w-[30%] my-auto mx-auto xl:mx-0 xl:my-0">
        <Image
          src={"/imgs/locandina-sample.png"}
          alt="Locandina"
          className="bg-black mask-b-from-90% mask-b-to-100% xl:mask-none"
          width={DEFAULT_SIZE}
          height={DEFAULT_SIZE}
        />
      </div>
      <div className="bg-black grow rounded-b-lg flex flex-col xl:rounded-b-none xl:rounded-e-lg p-10">
        <h3 className="text-xl md:text-2xl lg:text-3xl">{eventInsight.nome}</h3>
        <p className="text-md md:text-xl lg:text-2xl">
          {eventInsight.sottotitolo}
        </p>
        <p className="text-md md:text-lg lg:text-xl mt-5 lg:mt-10 text-balance">
          {eventInsight.descrizione}
        </p>
        <div className="mt-10 xl:mt-auto flex flex-col gap-5 lg:gap-0">
          <p className="text-md md:text-xl lg:text-xl flex flex-col lg:flex-none lg:inline-block">
            <strong>
              <CalendarClockIcon className="inline-block" />
            </strong>
            <span className="ms-0 lg:ms-5">{ eventInsight.data }</span>
          </p>
          <p className="text-md md:text-xl lg:text-xl flex flex-col lg:flex-none lg:inline-block">
            <strong>
              <MapIcon className="inline-block" />
            </strong>
            <span className="ms-0 lg:ms-5">{eventInsight.localita.nome}, {eventInsight.localita.via} - {eventInsight.localita.citta}</span>
          </p>
          <p className="text-md md:text-xl lg:text-xl flex flex-col lg:flex-none lg:inline-block">
            {
              eventInsight?.link_prenotazione && 
              <>
                <strong>
                  <NotebookPenIcon className="inline-block" /> Ulteriori info
                </strong>
                <span className="ms-0 lg:ms-5">{eventInsight?.link_prenotazione}</span>
              </>
            }
          </p>
        </div>
      </div>
    </article>
  );
}
