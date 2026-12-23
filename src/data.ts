// DİKKAT: Buradaki ilanların tamamı ÖRNEKTİR, gerçek değildir.
import type { ComponentProps } from 'react';
import type Ionicons from '@expo/vector-icons/Ionicons';

export type IkonAdi = ComponentProps<typeof Ionicons>['name'];

export const TURLER = ['Kamu', 'Belediye', 'Üniversite', 'Federasyon', 'Özel Sektör', 'Kurs/Seminer'] as const;
export type Tur = (typeof TURLER)[number];

export const BRANSLAR = ['Futbol', 'Basketbol', 'Voleybol', 'Jimnastik', 'Yüzme', 'Atletizm', 'Fitness', 'Tenis', 'Güreş', 'Hentbol'] as const;
export type Brans = (typeof BRANSLAR)[number];

export const BRANS_IKON: Record<Brans, IkonAdi> = {
  Futbol: 'football', Basketbol: 'basketball', Voleybol: 'baseball', Jimnastik: 'body',
  Yüzme: 'water', Atletizm: 'walk', Fitness: 'barbell', Tenis: 'tennisball',
  Güreş: 'people', Hentbol: 'hand-left',
};

export const ILLER = ('Adana,Adıyaman,Afyonkarahisar,Ağrı,Aksaray,Amasya,Ankara,Antalya,Ardahan,Artvin,Aydın,Balıkesir,Bartın,Batman,Bayburt,Bilecik,Bingöl,Bitlis,Bolu,Burdur,Bursa,Çanakkale,Çankırı,Çorum,Denizli,Diyarbakır,Düzce,Edirne,Elazığ,Erzincan,Erzurum,Eskişehir,Gaziantep,Giresun,Gümüşhane,Hakkari,Hatay,Iğdır,Isparta,İstanbul,İzmir,Kahramanmaraş,Karabük,Karaman,Kars,Kastamonu,Kayseri,Kilis,Kırıkkale,Kırklareli,Kırşehir,Kocaeli,Konya,Kütahya,Malatya,Manisa,Mardin,Mersin,Muğla,Muş,Nevşehir,Niğde,Ordu,Osmaniye,Rize,Sakarya,Samsun,Şanlıurfa,Siirt,Sinop,Sivas,Şırnak,Tekirdağ,Tokat,Trabzon,Tunceli,Uşak,Van,Yalova,Yozgat,Zonguldak').split(',');

export type Ilan = {
  id: string;
  baslik: string;
  kurum: string;
  tur: Tur;
  brans: Brans;
  il: string;
  kontenjan: number;
  kademe: number; // gereken en düşük antrenörlük kademesi
  kpss: boolean;
  millilik: boolean;
  yakinda: boolean; // alım olacağı bildirildi, başvuru henüz açılmadı
  yayinGun: number; // bugüne göre gün
  sonGun: number; // bugüne göre gün (eksi: süresi dolmuş)
  aciklama: string;
};

type Satir = [string, string, Tur, Brans, string, number, number, boolean, boolean, boolean, number, number];

const satirlar: Satir[] = [
  ['Sözleşmeli futbol antrenörü alımı', 'Örnek Kamu Kurumu', 'Kamu', 'Futbol', 'Ankara', 40, 2, true, false, false, 0, 6],
  ['Yaz spor okulu basketbol antrenörü', 'Örnek Büyükşehir Belediyesi', 'Belediye', 'Basketbol', 'İzmir', 8, 2, false, false, false, -1, 2],
  ['Voleybol altyapı antrenörü aranıyor', 'Örnek Spor Kulübü', 'Özel Sektör', 'Voleybol', 'İstanbul', 2, 3, false, false, false, -1, 12],
  ['Jimnastik antrenörü alımı yapılacak', 'Örnek Kamu Kurumu', 'Kamu', 'Jimnastik', 'Bursa', 15, 2, true, false, true, -2, 30],
  ['Yüzme antrenörü (tam zamanlı)', 'Örnek Yaşam Merkezi', 'Özel Sektör', 'Yüzme', 'Antalya', 3, 2, false, false, false, -3, 9],
  ['Millilik kapsamında atletizm antrenörü', 'Örnek Kamu Kurumu', 'Kamu', 'Atletizm', 'Konya', 5, 2, false, true, false, -3, 4],
  ['Spor bilimleri araştırma görevlisi', 'Örnek Üniversitesi', 'Üniversite', 'Atletizm', 'Eskişehir', 1, 1, false, false, false, -4, 11],
  ['2. Kademe tenis antrenör kursu', 'Örnek Tenis Federasyonu', 'Kurs/Seminer', 'Tenis', 'Ankara', 60, 1, false, false, true, -5, 21],
  ['Fitness eğitmeni aranıyor', 'Örnek Spor Salonu', 'Özel Sektör', 'Fitness', 'İstanbul', 4, 1, false, false, false, -5, 15],
  ['Güreş eğitim merkezi antrenörü', 'Örnek Güreş Federasyonu', 'Federasyon', 'Güreş', 'Sivas', 6, 3, false, false, false, -6, 8],
  ['Hentbol antrenörü alımı', 'Örnek İlçe Belediyesi', 'Belediye', 'Hentbol', 'Trabzon', 2, 2, true, false, false, -20, -4],
  ['Sözleşmeli basketbol antrenörü alımı', 'Örnek Kamu Kurumu', 'Kamu', 'Basketbol', 'Gaziantep', 25, 2, true, false, false, -40, -18],
  ['Futbol okulu antrenörü', 'Örnek Spor Kulübü', 'Özel Sektör', 'Futbol', 'Kocaeli', 3, 1, false, false, false, -30, -9],
];

export const ILANLAR: Ilan[] = satirlar.map(
  ([baslik, kurum, tur, brans, il, kontenjan, kademe, kpss, millilik, yakinda, yayinGun, sonGun], i) => ({
    id: String(i + 1), baslik, kurum, tur, brans, il, kontenjan, kademe, kpss, millilik, yakinda, yayinGun, sonGun,
    aciklama: `${kurum} tarafından ${il} ilinde ${brans.toLocaleLowerCase('tr')} alanında ${kontenjan} kişilik ${yakinda ? 'alım yapılacağı bildirilmiştir.' : 'başvuru açılmıştır.'} Bu metin prototip için hazırlanmış örnek bir açıklamadır.`,
  }),
);

export function tarih(gunFarki: number): string {
  const d = new Date();
  d.setDate(d.getDate() + gunFarki);
  const iki = (n: number) => String(n).padStart(2, '0');
  return `${iki(d.getDate())}.${iki(d.getMonth() + 1)}.${d.getFullYear()}`;
}

export function kalanSure(i: Ilan): string {
  if (i.sonGun < 0) return 'Süresi doldu';
  if (i.yakinda) return 'Yakında';
  if (i.sonGun === 0) return 'Son gün';
  return `Son ${i.sonGun} gün`;
}
