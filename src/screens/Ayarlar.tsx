import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import IlSecici from '../components/IlSecici';
import { Baslik, Cip } from '../components/Ortak';
import { Brans, BRANSLAR, Tur, TURLER } from '../data';
import { degistir } from '../filters';
import { ALT_BAR_BOSLUK, renk, f } from '../theme';

export type Tercih = { acik: boolean; branslar: Brans[]; turler: Tur[]; iller: string[]; sureHatirlat: boolean };

// Özel sektör bildirimi varsayılan olarak kapalı; kullanıcı isterse açar.
export const ILK_TERCIH: Tercih = {
  acik: true,
  branslar: [],
  turler: TURLER.filter((t) => t !== 'Özel Sektör'),
  iller: [],
  sureHatirlat: true,
};

function Kutu({ baslik, aciklama, children }: { baslik: string; aciklama?: string; children?: ReactNode }) {
  return (
    <View style={s.kutu}>
      <Text style={s.kutuBaslik}>{baslik}</Text>
      {aciklama ? <Text style={s.aciklama}>{aciklama}</Text> : null}
      {children}
    </View>
  );
}

function Anahtar({ ad, deger, degis }: { ad: string; deger: boolean; degis: (v: boolean) => void }) {
  return (
    <View style={s.anahtar}>
      <Text style={s.anahtarYazi}>{ad}</Text>
      <Switch value={deger} onValueChange={degis} thumbColor="#FFFFFF" trackColor={{ true: renk.vurgu, false: '#5A6585' }} accessibilityLabel={ad} />
    </View>
  );
}

export default function Ayarlar({ tercih, setTercih }: { tercih: Tercih; setTercih: (t: Tercih) => void }) {
  const guncelle = (p: Partial<Tercih>) => setTercih({ ...tercih, ...p });
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: ALT_BAR_BOSLUK }} keyboardShouldPersistTaps="handled">
      <Baslik metin="Ayarlar" alt="Hangi ilanlardan haberdar olmak istersin?" />
      <Kutu baslik="Bildirimler" aciklama="Prototipte tercihlerin kaydedilir, henüz bildirim gönderilmez.">
        <Anahtar ad="İlan bildirimleri" deger={tercih.acik} degis={(v) => guncelle({ acik: v })} />
        <Anahtar ad="Son başvuru hatırlatması" deger={tercih.acik && tercih.sureHatirlat} degis={(v) => guncelle({ sureHatirlat: v })} />
      </Kutu>
      {tercih.acik && (
        <>
          <Kutu baslik="İlan türleri">
            {TURLER.map((t) => (
              <Anahtar key={t} ad={t} deger={tercih.turler.includes(t)} degis={() => guncelle({ turler: degistir(tercih.turler, t) })} />
            ))}
          </Kutu>
          <Kutu baslik="Branşlar" aciklama="Seçim yapmazsan tüm branşlar için bildirim alırsın.">
            <View style={s.cipler}>
              {BRANSLAR.map((b) => <Cip key={b} etiket={b} secili={tercih.branslar.includes(b)} onPress={() => guncelle({ branslar: degistir(tercih.branslar, b) })} />)}
            </View>
          </Kutu>
          <Kutu baslik="İller">
            <IlSecici secili={tercih.iller} onSec={(il) => guncelle({ iller: degistir(tercih.iller, il) })} onTumu={() => guncelle({ iller: [] })} />
          </Kutu>
        </>
      )}
      <Kutu baslik="Hakkında" aciklama="Hayat BESYO’da bağımsız bir uygulamadır; hiçbir resmi kurumla bağlantısı yoktur. Bu sürümdeki tüm ilanlar örnektir. Sürüm 0.1 (prototip)." />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  kutu: { marginHorizontal: 16, marginBottom: 12, padding: 16, borderRadius: 20, backgroundColor: renk.cam, borderWidth: 1, borderColor: renk.cizgi },
  kutuBaslik: { color: renk.yazi, fontSize: 16, fontFamily: f.kalin, marginBottom: 6 },
  aciklama: { color: renk.yaziSoluk, fontFamily: f.govde, fontSize: 13, lineHeight: 19, marginBottom: 8 },
  anahtar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 42 },
  anahtarYazi: { fontFamily: f.govde, color: renk.yazi, flex: 1 },
  cipler: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
