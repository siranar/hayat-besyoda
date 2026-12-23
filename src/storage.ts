import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useRef, useState } from 'react';

// Telefonda kalıcı olarak saklanan değer.
export function useKalici<T>(anahtar: string, ilk: T) {
  const [deger, setDeger] = useState<T>(ilk);
  const yuklendi = useRef(false);

  useEffect(() => {
    AsyncStorage.getItem(anahtar)
      .then((v) => { if (v !== null) setDeger(JSON.parse(v)); })
      .catch(() => {})
      .finally(() => { yuklendi.current = true; });
  }, [anahtar]);

  const kaydet = (yeni: T) => {
    setDeger(yeni);
    if (yuklendi.current) AsyncStorage.setItem(anahtar, JSON.stringify(yeni)).catch(() => {});
  };

  return [deger, kaydet] as const;
}
