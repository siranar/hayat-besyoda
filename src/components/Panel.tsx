import Ionicons from '@expo/vector-icons/Ionicons';
import { ReactNode, useEffect, useRef, useState } from 'react';
import { Animated, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { GestureDetector, GestureHandlerRootView, useNativeGesture, usePanGesture } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { renk, f } from '../theme';

const KAPATMA_MESAFESI = 100; // bu kadar aşağı çekilince pencere kapanır
const KAPATMA_HIZI = 900; // hızlı fiske de kapatır

type Props = { acik: boolean; baslik: string; kapat: () => void; children: ReactNode; altKisim?: ReactNode };

// Alttan açılan pencere. Aşağı kaydırma, X, boşluğa dokunma veya geri tuşu kapatır.
export default function Panel({ acik, baslik, kapat, children, altKisim }: Props) {
  const bosluk = useSafeAreaInsets();
  const [kayma] = useState(() => new Animated.Value(0));
  const liste = useRef({ konum: 0, ustte: false });

  useEffect(() => {
    if (acik) {
      kayma.setValue(0);
      liste.current.konum = 0;
    }
  }, [acik, kayma]);

  const surukle = (y: number) => kayma.setValue(Math.max(0, y));

  const birak = (y: number, hiz: number, iptal: boolean) => {
    if (!iptal && (y > KAPATMA_MESAFESI || (y > 20 && hiz > KAPATMA_HIZI))) {
      Animated.timing(kayma, { toValue: 900, duration: 180, useNativeDriver: true }).start(() => kapat());
    } else {
      Animated.spring(kayma, { toValue: 0, bounciness: 4, useNativeDriver: true }).start();
    }
  };

  // Başlık bölümünden her zaman aşağı çekilebilir.
  const baslikHareketi = usePanGesture({
    runOnJS: true,
    activeOffsetY: [-10000, 8],
    onUpdate: (e) => surukle(e.translationY),
    onDeactivate: (e) => birak(e.translationY, e.velocityY, e.canceled),
  });

  // İçerikten çekme yalnızca liste en üstteyken pencereyi kapatır.
  const kaydirma = useNativeGesture({});
  const icerikHareketi = usePanGesture({
    runOnJS: true,
    activeOffsetY: [-10000, 10],
    failOffsetX: [-30, 30],
    simultaneousWith: kaydirma,
    onBegin: () => { liste.current.ustte = liste.current.konum <= 1; },
    onUpdate: (e) => { if (liste.current.ustte) surukle(e.translationY); },
    onDeactivate: (e) => { if (liste.current.ustte) birak(e.translationY, e.velocityY, e.canceled); },
  });

  return (
    <Modal visible={acik} transparent animationType="slide" onRequestClose={kapat} statusBarTranslucent navigationBarTranslucent>
      <GestureHandlerRootView style={s.perde}>
        <Pressable style={s.dis} onPress={kapat} accessibilityLabel="Kapat" />
        <Animated.View style={[s.panel, { paddingBottom: bosluk.bottom + 12, transform: [{ translateY: kayma }] }]}>
          <GestureDetector gesture={baslikHareketi}>
            <View collapsable={false} style={s.tutamacAlani}>
              <View style={s.tutamac} />
              <View style={s.ust}>
                <Text style={s.baslik}>{baslik}</Text>
                <Pressable onPress={kapat} hitSlop={12} accessibilityLabel="Kapat">
                  <Ionicons name="close" size={26} color={renk.yazi} />
                </Pressable>
              </View>
            </View>
          </GestureDetector>
          <GestureDetector gesture={icerikHareketi}>
            <View collapsable={false} style={s.kaydir}>
              <GestureDetector gesture={kaydirma}>
                <ScrollView contentContainerStyle={s.icerik} keyboardShouldPersistTaps="handled"
                  bounces={false} overScrollMode="never" scrollEventThrottle={16}
                  onScroll={(e) => { liste.current.konum = e.nativeEvent.contentOffset.y; }}>
                  {children}
                </ScrollView>
              </GestureDetector>
            </View>
          </GestureDetector>
          {altKisim}
        </Animated.View>
      </GestureHandlerRootView>
    </Modal>
  );
}

const s = StyleSheet.create({
  perde: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.55)' },
  dis: { flex: 1 },
  panel: { maxHeight: '85%', backgroundColor: renk.panel, borderTopLeftRadius: 28, borderTopRightRadius: 28, borderWidth: 1, borderColor: renk.cizgi, paddingHorizontal: 18 },
  tutamacAlani: { paddingTop: 10 },
  tutamac: { alignSelf: 'center', width: 44, height: 5, borderRadius: 3, backgroundColor: renk.cizgi, marginBottom: 10 },
  ust: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  baslik: { color: renk.yazi, fontSize: 20, fontFamily: f.kalin },
  kaydir: { flexShrink: 1 },
  icerik: { paddingBottom: 12 },
});
