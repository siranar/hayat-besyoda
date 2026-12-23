import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import FiltrePaneli from '../components/FiltrePaneli';
import IlanKarti from '../components/IlanKarti';
import { Bos, Cip } from '../components/Ortak';
import Panel from '../components/Panel';
import { ILANLAR, TURLER } from '../data';
import { Filtre, filtreSayisi, SIRALAMALAR, sirala, Siralama, uygula } from '../filters';
import { ALT_BAR_BOSLUK, f, kose, renk } from '../theme';
import type { ListeProps } from './tipler';

type Props = ListeProps & {
  filtre: Filtre;
  setFiltre: (f: Filtre) => void;
  siralama: Siralama;
  setSiralama: (s: Siralama) => void;
  bildirimeGit: () => void;
};

export default function AnaSayfa({ favoriler, favoriDegistir, ac, filtre, setFiltre, siralama, setSiralama, bildirimeGit }: Props) {
  const [arama, setArama] = useState('');
  const [panel, setPanel] = useState(false);
  const [siraPaneli, setSiraPaneli] = useState(false);
  const liste = sirala(uygula(ILANLAR.filter((i) => i.sonGun >= 0), filtre, arama), siralama);
  const siraAdi = SIRALAMALAR.find((x) => x.id === siralama)?.ad ?? SIRALAMALAR[0].ad;
  const sayi = filtreSayisi(filtre);

  return (
    <View style={s.ekran}>
      <View style={s.ust}>
        <View style={s.marka}>
          <Text style={s.ad} accessibilityRole="header">Hayat <Text style={{ color: renk.vurgu }}>BESYO’da</Text></Text>
          <Text style={s.slogan}>Antrenör alım ilanları</Text>
        </View>
        <Pressable onPress={bildirimeGit} style={s.kare} accessibilityRole="button" accessibilityLabel="Bildirim tercihleri">
          <Ionicons name="notifications-outline" size={22} color={renk.yazi} />
        </Pressable>
      </View>

      <View style={s.aramaSatiri}>
        <View style={s.arama}>
          <Ionicons name="search" size={20} color={renk.yaziSoluk} />
          <TextInput accessibilityLabel="İlan ara" value={arama} onChangeText={setArama} placeholder="Branş, il veya kurum ara" placeholderTextColor={renk.yaziSoluk} style={s.girdi} />
        </View>
        <Pressable onPress={() => setPanel(true)} style={[s.kare, sayi > 0 && s.aktif]} accessibilityRole="button" accessibilityLabel={sayi ? `Filtrele, ${sayi} seçili` : 'Filtrele'}>
          <Ionicons name="options-outline" size={22} color={sayi ? '#1A1030' : renk.yazi} />
          {sayi > 0 && <Text style={s.rozet}>{sayi}</Text>}
        </Pressable>
      </View>

      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.turler}>
          <Cip etiket="Tümü" secili={!filtre.turler.length} onPress={() => setFiltre({ ...filtre, turler: [] })} />
          {TURLER.map((t) => (
            <Cip key={t} etiket={t} secili={filtre.turler.includes(t)}
              onPress={() => setFiltre({ ...filtre, turler: filtre.turler.length === 1 && filtre.turler[0] === t ? [] : [t] })} />
          ))}
        </ScrollView>
      </View>

      <View style={s.bilgiSatiri}>
        <Text style={s.sayac}>{liste.length} ilan · örnek veri</Text>
        <Pressable onPress={() => setSiraPaneli(true)} style={s.siraButonu} accessibilityRole="button" accessibilityLabel={`Sırala: ${siraAdi}`}>
          <Ionicons name="swap-vertical" size={15} color={renk.yazi} />
          <Text style={s.siraYazi} numberOfLines={1}>{siraAdi}</Text>
          <Ionicons name="chevron-down" size={14} color={renk.yazi} />
        </Pressable>
      </View>

      <FlatList
        key={siralama}
        data={liste}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ paddingBottom: ALT_BAR_BOSLUK }}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Bos ikon="search-outline" metin="Bu seçimlere uyan ilan yok. Filtreleri temizlemeyi dene." />}
        renderItem={({ item }) => (
          <IlanKarti ilan={item} favori={favoriler.includes(item.id)} onPress={() => ac(item)} onFavori={() => favoriDegistir(item.id)} />
        )}
      />

      <Panel acik={siraPaneli} baslik="Sırala" kapat={() => setSiraPaneli(false)}>
        {SIRALAMALAR.map((x) => (
          <Pressable key={x.id} style={s.secenek} accessibilityRole="radio" accessibilityState={{ checked: x.id === siralama }}
            onPress={() => { setSiralama(x.id); setSiraPaneli(false); }}>
            <Text style={[s.secenekYazi, x.id === siralama && { color: renk.vurgu }]}>{x.ad}</Text>
            <Ionicons name={x.id === siralama ? 'radio-button-on' : 'radio-button-off'} size={22}
              color={x.id === siralama ? renk.vurgu : renk.yaziSoluk} />
          </Pressable>
        ))}
      </Panel>

      <FiltrePaneli acik={panel} filtre={filtre} setFiltre={setFiltre} kapat={() => setPanel(false)} sonuc={liste.length} />
    </View>
  );
}

const s = StyleSheet.create({
  ekran: { flex: 1 },
  ust: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, marginTop: 6 },
  marka: { flex: 1 },
  ad: { fontFamily: f.skor, fontSize: 34, lineHeight: 36, color: renk.yazi, letterSpacing: 0.3 },
  slogan: { color: renk.yaziSoluk, fontFamily: f.govde, fontSize: 12 },
  kare: { width: 48, height: 48, borderRadius: kose.orta, alignItems: 'center', justifyContent: 'center', backgroundColor: renk.cam, borderWidth: 1, borderColor: renk.cizgi },
  aramaSatiri: { flexDirection: 'row', gap: 10, marginHorizontal: 16, marginTop: 12 },
  arama: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, height: 48, borderRadius: kose.orta, backgroundColor: renk.cam, borderWidth: 1, borderColor: renk.cizgi },
  girdi: { flex: 1, minWidth: 0, fontFamily: f.govde, color: renk.yazi, fontSize: 15, padding: 0 },
  aktif: { backgroundColor: renk.vurgu, borderColor: renk.vurgu },
  rozet: { position: 'absolute', top: -4, right: -2, minWidth: 18, textAlign: 'center', borderRadius: 9, overflow: 'hidden', backgroundColor: '#FFFFFF', color: '#1A1030', fontSize: 11, fontFamily: f.kalin },
  turler: { gap: 8, paddingHorizontal: 16, paddingVertical: 6 },
  bilgiSatiri: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginHorizontal: 20, marginBottom: 10 },
  sayac: { color: renk.yaziSoluk, fontFamily: f.govde, fontSize: 12 },
  siraButonu: { flexShrink: 1, minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, borderRadius: kose.kucuk },
  siraYazi: { flexShrink: 1, color: renk.yazi, fontSize: 12, fontFamily: f.kalin },
  secenek: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingVertical: 15, borderTopWidth: 1, borderTopColor: renk.cizgi },
  secenekYazi: { color: renk.yazi, fontSize: 15, fontFamily: f.yarim, flex: 1 },
});
