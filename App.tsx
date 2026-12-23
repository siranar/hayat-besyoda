import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useFonts } from 'expo-font';
import { Barlow_400Regular, Barlow_600SemiBold, Barlow_700Bold } from '@expo-google-fonts/barlow';
import { BarlowCondensed_800ExtraBold } from '@expo-google-fonts/barlow-condensed';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AltBar, { Sekme } from './src/components/AltBar';
import Arkaplan from './src/components/Arkaplan';
import IlanDetayi from './src/components/IlanDetayi';
import type { Ilan } from './src/data';
import { BOS_FILTRE, degistir, Filtre, Siralama } from './src/filters';
import AnaSayfa from './src/screens/AnaSayfa';
import Ayarlar, { ILK_TERCIH, Tercih } from './src/screens/Ayarlar';
import { Favoriler, Gecmis } from './src/screens/Listeler';
import { useKalici } from './src/storage';
import { renk } from './src/theme';

export default function App() {
  const [yuklendi, fontHatasi] = useFonts({
    ...Ionicons.font, ...MaterialCommunityIcons.font,
    Barlow_400Regular, Barlow_600SemiBold, Barlow_700Bold, BarlowCondensed_800ExtraBold,
  });
  const [sekme, setSekme] = useState<Sekme>('ana');
  const [secili, setSecili] = useState<Ilan | null>(null);
  const [filtre, setFiltre] = useState<Filtre>(BOS_FILTRE);
  const [siralama, setSiralama] = useKalici<Siralama>('siralama', 'yeni');
  const [favoriler, setFavoriler] = useKalici<string[]>('favoriler', []);
  const [tercih, setTercih] = useKalici<Tercih>('tercih', ILK_TERCIH);

  // Geri tuşu: başka sekmedeyken ana sayfaya döner.
  useEffect(() => {
    const abonelik = BackHandler.addEventListener('hardwareBackPress', () => {
      if (sekme === 'ana') return false;
      setSekme('ana');
      return true;
    });
    return () => abonelik.remove();
  }, [sekme]);

  // Yazı tipi yüklenemezse sistem yazısıyla devam et, ekran boş kalmasın.
  if (!yuklendi && !fontHatasi) return <View style={s.kok} />;

  const liste = { favoriler, favoriDegistir: (id: string) => setFavoriler(degistir(favoriler, id)), ac: setSecili };

  return (
    <GestureHandlerRootView style={s.alan}>
      <SafeAreaProvider>
        <View style={s.kok}>
          <Arkaplan />
          <StatusBar style="light" />
          <SafeAreaView style={s.alan} edges={['top', 'left', 'right']}>
            {sekme === 'ana' && <AnaSayfa {...liste} filtre={filtre} setFiltre={setFiltre}
              siralama={siralama} setSiralama={setSiralama} bildirimeGit={() => setSekme('ayar')} />}
            {sekme === 'favori' && <Favoriler {...liste} />}
            {sekme === 'gecmis' && <Gecmis {...liste} />}
            {sekme === 'ayar' && <Ayarlar tercih={tercih} setTercih={setTercih} />}
          </SafeAreaView>
          <AltBar sekme={sekme} setSekme={setSekme} />
          <IlanDetayi ilan={secili} favori={!!secili && favoriler.includes(secili.id)}
            onFavori={() => secili && liste.favoriDegistir(secili.id)} kapat={() => setSecili(null)} />
        </View>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const s = StyleSheet.create({
  kok: { flex: 1, backgroundColor: renk.zeminUst },
  alan: { flex: 1 },
});
