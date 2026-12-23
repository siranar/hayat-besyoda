import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { BRANSLAR, TURLER } from '../data';
import { BOS_FILTRE, degistir, Filtre } from '../filters';
import { renk, f } from '../theme';
import IlSecici from './IlSecici';
import { Cip } from './Ortak';
import Panel from './Panel';

type Props = { acik: boolean; filtre: Filtre; setFiltre: (f: Filtre) => void; kapat: () => void; sonuc: number };

export default function FiltrePaneli({ acik, filtre, setFiltre, kapat, sonuc }: Props) {
  const guncelle = (p: Partial<Filtre>) => setFiltre({ ...filtre, ...p });
  return (
    <Panel acik={acik} baslik="Filtrele" kapat={kapat}
      altKisim={
        <View style={s.butonlar}>
          <Pressable style={s.temizle} onPress={() => setFiltre(BOS_FILTRE)}><Text style={s.temizleYazi}>Temizle</Text></Pressable>
          <Pressable style={s.goster} onPress={kapat}><Text style={s.gosterYazi}>{sonuc} ilanı göster</Text></Pressable>
        </View>
      }>
      <Text style={s.bolum}>İlan türü</Text>
      <View style={s.cipler}>
        {TURLER.map((t) => <Cip key={t} etiket={t} secili={filtre.turler.includes(t)} onPress={() => guncelle({ turler: degistir(filtre.turler, t) })} />)}
      </View>
      <Text style={s.bolum}>Branş</Text>
      <View style={s.cipler}>
        {BRANSLAR.map((b) => <Cip key={b} etiket={b} secili={filtre.branslar.includes(b)} onPress={() => guncelle({ branslar: degistir(filtre.branslar, b) })} />)}
      </View>
      <Text style={s.bolum}>İl</Text>
      <IlSecici secili={filtre.il ? [filtre.il] : []} onSec={(il) => guncelle({ il: filtre.il === il ? null : il })} onTumu={() => guncelle({ il: null })} />
      <Text style={s.bolum}>Antrenörlük kademem</Text>
      <View style={s.cipler}>
        {[1, 2, 3, 4, 5].map((k) => <Cip key={k} etiket={`${k}. kademe`} secili={filtre.kademem === k} onPress={() => guncelle({ kademem: filtre.kademem === k ? null : k })} />)}
      </View>
      <View style={s.anahtar}>
        <Text style={s.anahtarYazi}>Yalnızca KPSS istemeyenler</Text>
        <Switch value={filtre.kpsssiz} onValueChange={(v) => guncelle({ kpsssiz: v })} thumbColor="#FFFFFF" trackColor={{ true: renk.vurgu, false: '#5A6585' }} />
      </View>
      <View style={s.anahtar}>
        <Text style={s.anahtarYazi}>Millilik şartı olanları gizle</Text>
        <Switch value={filtre.millilikHaric} onValueChange={(v) => guncelle({ millilikHaric: v })} thumbColor="#FFFFFF" trackColor={{ true: renk.vurgu, false: '#5A6585' }} />
      </View>
    </Panel>
  );
}

const s = StyleSheet.create({
  bolum: { color: renk.yazi, fontFamily: f.kalin, marginTop: 16, marginBottom: 10 },
  cipler: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  anahtar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 },
  anahtarYazi: { fontFamily: f.govde, color: renk.yazi, flex: 1 },
  butonlar: { flexDirection: 'row', gap: 10, paddingTop: 10 },
  temizle: { paddingVertical: 14, paddingHorizontal: 22, borderRadius: 16, borderWidth: 1, borderColor: renk.cizgi },
  temizleYazi: { color: renk.yazi, fontFamily: f.kalin },
  goster: { flex: 1, alignItems: 'center', paddingVertical: 14, borderRadius: 16, backgroundColor: renk.vurgu },
  gosterYazi: { color: '#1A1030', fontFamily: f.kalin },
});
