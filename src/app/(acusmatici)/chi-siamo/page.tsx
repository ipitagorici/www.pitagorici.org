"use client";
import { useEffect, useState } from "react";
import FullScreenSection from "../../_components/FullScreenSection";
import "react-photo-album/rows.css";
import { Sponsor } from "../../_types/Sponsor";
import { api } from "../../_lib/apiRequest";
import Image from "next/image";
import { buildDataURI } from "../../_lib/base64decoder";
import Marquee from "react-fast-marquee";

export default function AboutUs() {
  const [sponsors, setSponsors] = useState<Sponsor[]>([])
  useEffect(() => { 
    api.get<Sponsor[]>("/sponsors").then(res => setSponsors(res))
  }, []);
  const logoSize = 128;
  const imagesSize = 2048;
  const showStory = false;
  return (
    <FullScreenSection className="w-[75%] mx-auto mt-20 overflow-visible">
      {
        showStory && <>
          <h1 className="text-5xl mb-5">Le origini</h1>
          <p>
          </p>
          <hr className="my-5" />
        </>
      }
      <h2 className="text-3xl mb-5">La squadra</h2>
      <article className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        <Image src="/imgs/groups/g1.jpg" alt="Foto di gruppo" width={imagesSize} height={imagesSize} />
        <Image src="/imgs/groups/g2.jpg" alt="Foto di gruppo" width={imagesSize} height={imagesSize} />
        <Image src="/imgs/groups/g3.jpg" alt="Foto di gruppo" width={imagesSize} height={imagesSize} />
        <Image src="/imgs/groups/g4.jpg" alt="Foto di gruppo" width={imagesSize} height={imagesSize} />
        <Image className="md:col-span-2" src="/imgs/groups/g5.jpg" alt="Foto di gruppo" width={imagesSize} height={imagesSize} />
        <Image className="md:col-span-2" src="/imgs/groups/g6.jpg" alt="Foto di gruppo" width={imagesSize} height={imagesSize} />
      </article>
      <hr className="my-5"/>
      <h2 className="text-2xl mb-5">Hanno creduto in noi</h2>
      {
        sponsors.length > 0 && <Marquee autoFill className="bg-white">
          {sponsors.map((sponsor, i) => <div className={`mx-5 content-center w-[${logoSize}px] h-[${logoSize}px]`} key={i}>
            <Image
              src={buildDataURI("image/png", sponsor.logo)}
              alt={`Logo di ${sponsor.nome}`}
              width={logoSize}
              height={logoSize}
            />  
          </div>
          )}
        </Marquee>
      }
    </FullScreenSection>
  );
}
