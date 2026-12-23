import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { IkonAdi } from '../data';
import { f, kose, renk } from '../theme';

export type Sekme = 'ana' | 'favori' | 'gecmis' | 'ayar';

const SEKMELER: { id: Sekme; ad: string; ikon: IkonAdi; secili: IkonAdi }[] = [
  { id: 'ana', ad: 'Ana Sayfa', ikon: 'home-outline', secili: 'home' },
  { id: 'favori', ad: 'Favoriler', ikon: 'bookmark-outline', secili: 'bookmark' },
  { id: 'gecmis', ad: 'Geçmiş', ikon: 'time-outline', secili: 'time' },
  { id: 'ayar', ad: 'Ayarlar', ikon: 'settings-outline', secili: 'settings' },
];

export default function AltBar({ sekme, setSekme }: { sekme: Sekme; setSekme: (s: Sekme) => void }) {
  const bosluk = useSafeAreaInsets();
  return (
    <View style={[s.bar, { bottom: bosluk.bottom + 10 }]}>
      {SEKMELER.map((x) => {
        const aktif = x.id === sekme;
        return (
          <Pressable key={x.id} style={s.oge} onPress={() => setSekme(x.id)} accessibilityRole="tab" accessibilityState={{ selected: aktif }} accessibilityLabel={x.ad}>
            <Ionicons name={aktif ? x.secili : x.ikon} size={23} color={aktif ? renk.vurgu : renk.yazi} />
            <Text style={[s.ad, aktif && { color: renk.vurgu }]} maxFontSizeMultiplier={1.2}>{x.ad}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  bar: { position: 'absolute', left: 16, right: 16, flexDirection: 'row', backgroundColor: renk.altBar, borderRadius: kose.buyuk, borderWidth: 1, borderColor: renk.cizgi, paddingVertical: 10 },
  oge: { flex: 1, minHeight: 48, justifyContent: 'center', alignItems: 'center', gap: 3 },
  ad: { color: renk.yazi, fontSize: 11, fontFamily: f.yarim },
});
