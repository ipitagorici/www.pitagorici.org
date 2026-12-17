"use client";
import Image from "next/image";
import FullScreenSection from "@/src/app/_components/FullScreenSection";
import {
  ArrowDownCircleIcon,
  CameraIcon,
  PaperclipIcon,
  TriangleIcon,
  VideoIcon,
} from "lucide-react";
import Badge from "@/src/app/_components/ui/Badge";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import { RowsPhotoAlbum } from "react-photo-album";
import Lightbox from "yet-another-react-lightbox";
import "react-photo-album/rows.css";
import "yet-another-react-lightbox/styles.css";
import { formatDate } from "@/src/app/_lib/utils";
import { buildDataURI } from "@/src/app/_lib/base64decoder";
import { EventContext } from "./EventContext";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";

export default function EventDetailsClient() {
  const [showArrowDown, setShowArrowDown] = useState<boolean>(false);

  const event = useContext(EventContext);
  const photos = event.foto.immagini.map((picture) => {
    return {
      src: picture.contenuto,
      width: picture.larghezza,
      height: picture.altezza,
    };
  });
  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowArrowDown(true);
    }, 5000);
    return () => clearTimeout(timeout);
  }, []);

  /* FULLSCREEN settings */
  const [auto, setAuto] = useState(false)
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  
  /* ZOOM Plugin Params */
  const [animationDuration, setAnimationDuration] = useState(500);
  const [maxZoomPixelRatio, setMaxZoomPixelRatio] = useState(2);
  const [zoomInMultiplier, setZoomInMultiplier] = useState(2);
  const [doubleTapDelay, setDoubleTapDelay] = useState(300);
  const [doubleClickDelay, setDoubleClickDelay] = useState(300);
  const [doubleClickMaxStops, setDoubleClickMaxStops] = useState(2);
  const [keyboardMoveDistance, setKeyboardMoveDistance] = useState(50);
  const [wheelZoomDistanceFactor, setWheelZoomDistanceFactor] = useState(100);
  const [pinchZoomDistanceFactor, setPinchZoomDistanceFactor] = useState(100);
  const [scrollToZoom, setScrollToZoom] = useState(true);

  /* SLIDESHOW Plugin Params */
  const [autoplay, setAutoplay] = useState(false);
  const [delay, setDelay] = useState(3000);

  return (
    <>
      <FullScreenSection
        id="hero"
        className="items-center justify-center -mt-20"
      >
        <div className="bg-black/75 w-full grow flex flex-col gap-3 items-center justify-center relative">
          {event?.cover && (
            <Image
              src={event?.cover.contenuto}
              className="w-full h-full absolute -z-1 object-cover mask-b-from-90% mask-b-to-100%"
              width={1920}
              height={1080}
              alt="cover"
            />
          )}
          <Badge className="text-center mx-3 ring-2 text-sm md:text-lg mb-5">
            <small>
              {event?.localita.nome}, {event?.localita.citta}{" "}<br className="sm:hidden"/>
              <TriangleIcon className="scale-75 inline-block pb-1 text-accent motion-safe:animate-pulse" />{" "}<br className="sm:hidden"/>
              {formatDate(event?.data)}
            </small>
          </Badge>
          <h1 className="text-2xl sm:text-3xl md:text-5xl text-center">{event?.nome}</h1>
          {event?.sottotitolo && (
            <p className="text-lg sm:text-xl md:text-3xl px-5 text-center">
              {event?.sottotitolo}
            </p>
          )}
          <div className="w-[50%] gap-5 lg:gap-0 flex flex-col items-center md:flex-row justify-between pt-10">
            {event?.videoYT && (
              <Link href={event?.videoYT} className="text-nowrap">
                <VideoIcon className="inline-block me-2" /> Registrazione
                dell&apos;evento
              </Link>
            )}
            {event?.locandina && (
              <Link href={buildDataURI("image/png", event.locandina.contenuto)}>
                <PaperclipIcon className="inline-block me-2" /> Locandina
              </Link>
            )}
          </div>
          {showArrowDown && (
            <Link href="#gallery" className="normal absolute bottom-10">
              <ArrowDownCircleIcon className="text-accent scale-125 inline-block motion-safe:animate-bounce" />
            </Link>
          )}
        </div>
      </FullScreenSection>
      <FullScreenSection id="gallery" className="pt-10 px-5 sm:px-10">
        <article>
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center">
            <h2 className="text-2xl md:text-4xl w-fit">Galleria</h2>
            <p className="text-sm md:text-lg pb-3 lg:pb-0 w-fit italic">
              <CameraIcon className="scale-75 inline-block" />
              {event?.foto.crediti
                .map((each) => ` ${each.nome} ${each.cognome}`)
                .join(",")}
            </p>
          </div>
          <p className="pb-5">Clicca una foto per ingrandirla!</p>
          <RowsPhotoAlbum
            spacing={2}
            componentsProps={{container: {className: "eventGallery"}}}
            photos={photos}
            onClick={({ index }) => setCurrentIndex(index)}
          />
          <Lightbox
            index={currentIndex}
            slides={photos}
            fullscreen={{ auto }}
            open={currentIndex >= 0}
            close={() => setCurrentIndex(-1)}
            plugins={[Counter, Fullscreen, Zoom, Slideshow]}
            animation={{ zoom: animationDuration }}
            counter={{
              container: {
                className: "fs-6",
                style: { top: 0, bottom: "unset" },
              },
            }}
            slideshow={{ autoplay, delay }}
            zoom={{
              maxZoomPixelRatio,
              zoomInMultiplier,
              doubleTapDelay,
              doubleClickDelay,
              doubleClickMaxStops,
              keyboardMoveDistance,
              wheelZoomDistanceFactor,
              pinchZoomDistanceFactor,
              scrollToZoom,
            }}
          />
        </article>
      </FullScreenSection>
    </>
  );
}
