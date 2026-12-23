import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ilan, kalanSure, tarih } from '../data';
import { renk, f } from '../theme';
import Panel from './Panel';

type Props = { ilan: Ilan | null; favori: boolean; onFavori: () => void; kapat: () => void };

export default function IlanDetayi({ ilan, favori, onFavori, kapat }: Props) {
  if (!ilan) return null;
  const satirlar: [string, string][] = [
    ['Kurum', ilan.kurum], ['İlan türü', ilan.tur], ['Branş', ilan.brans], ['İl', ilan.il],
    ['Kontenjan', `${ilan.kontenjan} kişi`], ['Antrenörlük belgesi', `En az ${ilan.kademe}. kademe`],
    ['KPSS', ilan.kpss ? 'Gerekli' : 'İstenmiyor'], ['Millilik', ilan.millilik ? 'Gerekli' : 'İstenmiyor'],
    ['Yayın tarihi', tarih(ilan.yayinGun)], ['Son başvuru', ilan.yakinda ? 'Henüz açıklanmadı' : tarih(ilan.sonGun)],
    ['Durum', kalanSure(ilan)],
  ];
  return (
    <Panel acik baslik="İlan detayı" kapat={kapat}
      altKisim={
        <Pressable style={s.buton} onPress={onFavori}>
          <Ionicons name={favori ? 'bookmark' : 'bookmark-outline'} size={20} color="#1A1030" />
          <Text style={s.butonYazi}>{favori ? 'Favorilerden çıkar' : 'Favorilere ekle'}</Text>
        </Pressable>
      }>
      <Text style={s.uyari}>ÖRNEK İLAN · Gerçek değildir</Text>
      <Text style={s.baslik}>{ilan.baslik}</Text>
      <Text style={s.aciklama}>{ilan.aciklama}</Text>
      {satirlar.map(([ad, deger]) => (
        <View key={ad} style={s.satir}>
          <Text style={s.ad}>{ad}</Text>
          <Text style={s.deger}>{deger}</Text>
        </View>
      ))}
      <Text style={s.kaynak}>Gerçek ilanlarda resmi kaynak bağlantısı burada yer alacak.</Text>
    </Panel>
  );
}

const s = StyleSheet.create({
  uyari: { color: renk.vurgu, fontSize: 12, fontFamily: f.kalin, marginBottom: 8 },
  baslik: { color: renk.yazi, fontSize: 19, fontFamily: f.kalin, marginBottom: 8 },
  aciklama: { fontFamily: f.govde, color: renk.yaziSoluk, lineHeight: 21, marginBottom: 12 },
  satir: { flexDirection: 'row', justifyContent: 'space-between', gap: 16, paddingVertical: 10, borderTopWidth: 1, borderTopColor: renk.cizgi },
  ad: { fontFamily: f.govde, color: renk.yaziSoluk },
  deger: { color: renk.yazi, fontFamily: f.yarim, flex: 1, textAlign: 'right' },
  kaynak: { color: renk.yaziSoluk, fontFamily: f.govde, fontSize: 12, marginTop: 14 },
  buton: { flexDirection: 'row', gap: 8, justifyContent: 'center', alignItems: 'center', backgroundColor: renk.vurgu, paddingVertical: 14, borderRadius: 16, marginTop: 10 },
  butonYazi: { color: '#1A1030', fontFamily: f.kalin },
});
