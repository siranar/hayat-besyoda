import { FlatList } from 'react-native';
import IlanKarti from '../components/IlanKarti';
import { Baslik, Bos } from '../components/Ortak';
import { IkonAdi, Ilan, ILANLAR } from '../data';
import { ALT_BAR_BOSLUK } from '../theme';
import type { ListeProps } from './tipler';

function Liste({ veri, baslik, alt, bosIkon, bosMetin, favoriler, favoriDegistir, ac }:
  ListeProps & { veri: Ilan[]; baslik: string; alt: string; bosIkon: IkonAdi; bosMetin: string }) {
  return (
    <FlatList
      data={veri}
      keyExtractor={(i) => i.id}
      contentContainerStyle={{ paddingBottom: ALT_BAR_BOSLUK }}
      ListHeaderComponent={<Baslik metin={baslik} alt={alt} />}
      ListEmptyComponent={<Bos ikon={bosIkon} metin={bosMetin} />}
      renderItem={({ item }) => (
        <IlanKarti ilan={item} favori={favoriler.includes(item.id)} onPress={() => ac(item)} onFavori={() => favoriDegistir(item.id)} />
      )}
    />
  );
}

export function Favoriler(p: ListeProps) {
  return <Liste {...p} veri={ILANLAR.filter((i) => p.favoriler.includes(i.id))} baslik="Favoriler" alt="Kaydettiğin ilanlar"
    bosIkon="bookmark-outline" bosMetin="Henüz favori ilanın yok. İlan kartındaki yer imine dokun." />;
}

export function Gecmis(p: ListeProps) {
  return <Liste {...p} veri={ILANLAR.filter((i) => i.sonGun < 0).sort((a, b) => b.sonGun - a.sonGun)} baslik="Geçmiş ilanlar"
    alt="Başvuru süresi dolanlar · Örnek veriler" bosIkon="time-outline" bosMetin="Geçmiş ilan yok." />;
}
