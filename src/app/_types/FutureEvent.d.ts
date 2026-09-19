import { Location } from "./Location";
import { SponsorMaterial } from "./SponsorMaterial";

export type FutureEvent = {
  id: number;
  nome: string;
  sottotitolo: string;
  data: string;
  ora?: string;
  descrizione?: string;
  link_prenotazione?: string;
} & { localita: Omit<Location, "id"> } & { locandina?: SponsorMaterial };
