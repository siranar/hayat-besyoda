import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ilan, kalanSure, tarih } from '../data';
import { f, kose, renk } from '../theme';

export const KART_YUKSEKLIK = 128; // referans tasarımdaki kartın yaklaşık üçte biri

type Props = { ilan: Ilan; favori: boolean; onPress: () => void; onFavori: () => void };

// Sol blok skor panosu gibi okunur: kalan gün büyük sayı, acilse vurgu rengi.
// Neden: kullanıcının kartta ilk aradığı şey "ne zaman bitiyor"; sayı bunu tek bakışta verir.
function Pano({ ilan, acil }: { ilan: Ilan; acil: boolean }) {
  if (ilan.yakinda) return <><Ionicons name="hourglass-outline" size={26} color={renk.yazi} /><Text style={s.panoAlt}>YAKINDA</Text></>;
  if (ilan.sonGun === 0) return <><Text style={[s.sayi, s.sayiAcil]}>0</Text><Text style={[s.panoAlt, s.altAcil]}>SON GÜN</Text></>;
  return (
    <>
      <Text style={[s.sayi, acil && s.sayiAcil]}>{ilan.sonGun}</Text>
      <Text style={[s.panoAlt, acil && s.altAcil]}>GÜN KALDI</Text>
    </>
  );
}

export default function IlanKarti({ ilan, favori, onPress, onFavori }: Props) {
  const acil = ilan.sonGun >= 0 && ilan.sonGun <= 4 && !ilan.yakinda;
  const dolmus = ilan.sonGun < 0;
  return (
    <Pressable onPress={onPress} accessibilityRole="button"
      accessibilityLabel={`${ilan.baslik}, ${ilan.kurum}, ${ilan.il}, ${kalanSure(ilan)}`}
      style={({ pressed }) => [s.kart, pressed && s.basili, dolmus && s.dolmus]}>
      <View style={s.pano}>
        {dolmus ? <Text style={s.panoAlt}>BİTTİ</Text> : <Pano ilan={ilan} acil={acil} />}
      </View>
      <View style={s.icerik}>
        <Text style={s.tur} numberOfLines={1}>{ilan.brans.toLocaleUpperCase('tr')} · {ilan.tur.toLocaleUpperCase('tr')}</Text>
        <Text style={s.baslik} numberOfLines={2} maxFontSizeMultiplier={1.2}>{ilan.baslik}</Text>
        <Text style={s.kurum} numberOfLines={1}>{ilan.kurum}</Text>
        <Text style={s.bilgi} numberOfLines={1}>{ilan.il} · {ilan.kontenjan} kişi · {tarih(ilan.yayinGun)}</Text>
      </View>
      <Pressable onPress={onFavori} style={s.favori} accessibilityRole="button"
        accessibilityLabel={favori ? 'Favorilerden çıkar' : 'Favorilere ekle'}>
        <Ionicons name={favori ? 'bookmark' : 'bookmark-outline'} size={22} color={favori ? renk.vurgu : renk.yazi} />
      </Pressable>
    </Pressable>
  );
}

const s = StyleSheet.create({
  kart: { height: KART_YUKSEKLIK, flexDirection: 'row', marginHorizontal: 16, marginBottom: 10, borderRadius: kose.orta, backgroundColor: renk.cam, borderWidth: 1, borderColor: renk.cizgi, overflow: 'hidden' },
  basili: { backgroundColor: renk.camKoyu },
  dolmus: { opacity: 0.65 },
  pano: { width: 78, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(5,10,30,0.35)', paddingHorizontal: 4 },
  sayi: { fontFamily: f.skor, fontSize: 42, lineHeight: 44, color: renk.yazi },
  sayiAcil: { color: renk.vurgu },
  panoAlt: { fontFamily: f.kalin, fontSize: 11, letterSpacing: 0.8, color: renk.yazi, marginTop: 2 },
  altAcil: { color: renk.vurgu },
  icerik: { flex: 1, paddingVertical: 12, paddingLeft: 14, paddingRight: 44, justifyContent: 'space-between' },
  tur: { fontFamily: f.kalin, fontSize: 11, letterSpacing: 0.6, color: '#7EE8DF' },
  baslik: { fontFamily: f.kalin, fontSize: 16, lineHeight: 19, color: renk.yazi },
  kurum: { fontFamily: f.govde, fontSize: 13, color: renk.yaziSoluk },
  bilgi: { fontFamily: f.govde, fontSize: 12, color: renk.yaziSoluk },
  favori: { position: 'absolute', right: 0, bottom: 0, width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
});
