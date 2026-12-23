import type { Ilan } from '../data';

export type ListeProps = {
  favoriler: string[];
  favoriDegistir: (id: string) => void;
  ac: (ilan: Ilan) => void;
};
