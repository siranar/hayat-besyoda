import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { ILLER } from '../data';
import { renk, f } from '../theme';
import { Cip } from './Ortak';

type Props = { secili: string[]; onSec: (il: string) => void; onTumu: () => void };

export default function IlSecici({ secili, onSec, onTumu }: Props) {
  const [ara, setAra] = useState('');
  const q = ara.trim().toLocaleLowerCase('tr');
  const liste = q
    ? ILLER.filter((il) => il.toLocaleLowerCase('tr').startsWith(q)).slice(0, 12)
    : [...new Set([...secili, 'Ankara', 'İstanbul', 'İzmir', 'Antalya', 'Bursa'])];
  return (
    <View>
      <TextInput value={ara} onChangeText={setAra} placeholder="İl adı yaz..." placeholderTextColor={renk.yaziSoluk} style={s.girdi} />
      <View style={s.cipler}>
        <Cip etiket="Tüm iller" secili={!secili.length} onPress={onTumu} />
        {liste.map((il) => (
          <Cip key={il} etiket={il} secili={secili.includes(il)} onPress={() => { onSec(il); setAra(''); }} />
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  girdi: { fontFamily: f.govde, color: renk.yazi, backgroundColor: renk.cam, borderRadius: 12, borderWidth: 1, borderColor: renk.cizgi, paddingHorizontal: 12, paddingVertical: 8, marginBottom: 10 },
  cipler: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
