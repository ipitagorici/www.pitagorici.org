import { Photo } from "./Photo"
import { PastEvent } from "./PastEvent";
import { Photographer } from "./Photographer";

export type PastEventDetails = PastEvent & {
  videoYT: string,
  descrizione: string,
  locandina: {
    id: number,
    nome: string,
    contenuto: string,
    altezza: number,
    larghezza: number,
  },
  foto: {
    crediti: Photographer[],
    immagini: Photo[]
  };
}