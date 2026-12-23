import type { Brans, Ilan, Tur } from './data';

export type Filtre = {
  turler: Tur[];
  branslar: Brans[];
  il: string | null;
  kpsssiz: boolean;
  millilikHaric: boolean;
  kademem: number | null;
};

export const BOS_FILTRE: Filtre = { turler: [], branslar: [], il: null, kpsssiz: false, millilikHaric: false, kademem: null };

export const filtreSayisi = (f: Filtre) =>
  f.turler.length + f.branslar.length + (f.il ? 1 : 0) + (f.kpsssiz ? 1 : 0) + (f.millilikHaric ? 1 : 0) + (f.kademem ? 1 : 0);

const sade = (s: string) => s.toLocaleLowerCase('tr');

export function uygula(ilanlar: Ilan[], f: Filtre, arama: string): Ilan[] {
  const q = sade(arama.trim());
  return ilanlar.filter(
    (i) =>
      (!f.turler.length || f.turler.includes(i.tur)) &&
      (!f.branslar.length || f.branslar.includes(i.brans)) &&
      (!f.il || i.il === f.il) &&
      (!f.kpsssiz || !i.kpss) &&
      (!f.millilikHaric || !i.millilik) &&
      (!f.kademem || i.kademe <= f.kademem) &&
      (!q || sade(`${i.baslik} ${i.kurum} ${i.il} ${i.brans} ${i.tur}`).includes(q)),
  );
}

export const degistir = <T,>(liste: T[], oge: T): T[] =>
  liste.includes(oge) ? liste.filter((x) => x !== oge) : [...liste, oge];

export const SIRALAMALAR = [
  { id: 'yeni', ad: 'En yeni' },
  { id: 'sureAz', ad: 'Kalan gün: önce en az' },
  { id: 'sureCok', ad: 'Kalan gün: önce en çok' },
  { id: 'kontenjanCok', ad: 'Kontenjan: önce en çok' },
  { id: 'kontenjanAz', ad: 'Kontenjan: önce en az' },
] as const;

export type Siralama = (typeof SIRALAMALAR)[number]['id'];

// Eşitlikte yeni ilan üstte kalır. "Yakında" ilanlarının son başvuru günü
// belli olmadığı için kalan güne göre sıralamada en sona gider.
export function sirala(ilanlar: Ilan[], s: Siralama): Ilan[] {
  const fark = (a: Ilan, b: Ilan): number => {
    if (s === 'kontenjanCok') return b.kontenjan - a.kontenjan;
    if (s === 'kontenjanAz') return a.kontenjan - b.kontenjan;
    if (s === 'sureAz' || s === 'sureCok') {
      if (a.yakinda || b.yakinda) return Number(a.yakinda) - Number(b.yakinda);
      return s === 'sureAz' ? a.sonGun - b.sonGun : b.sonGun - a.sonGun;
    }
    return 0;
  };
  return [...ilanlar].sort((a, b) => fark(a, b) || b.yayinGun - a.yayinGun);
}
