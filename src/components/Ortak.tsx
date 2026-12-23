import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { IkonAdi } from '../data';
import { f, kose, renk } from '../theme';

export function Cip({ etiket, secili, onPress }: { etiket: string; secili: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected: secili }}
      hitSlop={{ top: 2, bottom: 2 }} style={[s.cip, secili && s.cipSecili]}>
      <Text style={[s.cipYazi, secili && s.cipYaziSecili]}>{etiket}</Text>
    </Pressable>
  );
}

export function Baslik({ metin, alt }: { metin: string; alt?: string }) {
  return (
    <View style={s.baslikKutu}>
      <Text style={s.baslik}>{metin}</Text>
      {alt ? <Text style={s.alt}>{alt}</Text> : null}
    </View>
  );
}

export function Bos({ ikon, metin }: { ikon: IkonAdi; metin: string }) {
  return (
    <View style={s.bos}>
      <Ionicons name={ikon} size={42} color={renk.yaziSoluk} />
      <Text style={s.bosYazi}>{metin}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  cip: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 14, borderRadius: kose.kucuk, backgroundColor: renk.cam, borderWidth: 1, borderColor: renk.cizgi },
  cipSecili: { backgroundColor: renk.vurgu, borderColor: renk.vurgu },
  cipYazi: { color: renk.yazi, fontSize: 13, fontFamily: f.yarim },
  cipYaziSecili: { color: '#1A1030', fontFamily: f.kalin },
  baslikKutu: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 12 },
  baslik: { fontFamily: f.skor, color: renk.yazi, fontSize: 34, lineHeight: 36 },
  alt: { fontFamily: f.govde, fontSize: 15, color: renk.yaziSoluk, marginTop: 4 },
  bos: { alignItems: 'center', paddingTop: 60, paddingHorizontal: 40, gap: 12 },
  bosYazi: { color: renk.yaziSoluk, textAlign: 'center', fontFamily: f.govde, fontSize: 15 },
});
