import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Circle, Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { renk } from '../theme';

// Özgün arka plan: gece mavisi geçiş, ışık lekeleri ve koşu pisti kulvarları.
export default function Arkaplan() {
  const { width: g, height: y } = useWindowDimensions();
  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: 'none' }]}>
      <LinearGradient colors={[renk.zeminUst, renk.zeminOrta, renk.zeminAlt]} style={StyleSheet.absoluteFill} />
      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" viewBox={`0 0 ${g} ${y}`} preserveAspectRatio="xMidYMid slice">
        <Defs>
          <RadialGradient id="turuncu" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor="#FF8A3D" stopOpacity="0.55" />
            <Stop offset="1" stopColor="#FF8A3D" stopOpacity="0" />
          </RadialGradient>
          <RadialGradient id="turkuaz" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor="#25D0C4" stopOpacity="0.40" />
            <Stop offset="1" stopColor="#25D0C4" stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Rect x={g * 0.35} y={-y * 0.15} width={g} height={y * 0.5} fill="url(#turuncu)" />
        <Rect x={-g * 0.5} y={y * 0.35} width={g * 1.2} height={y * 0.55} fill="url(#turkuaz)" />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <Circle key={k} cx={g * 1.05} cy={y * 0.82} r={g * 0.45 + k * 34} fill="none"
            stroke={k % 2 ? '#FFFFFF' : '#FF8A3D'} strokeOpacity={0.12} strokeWidth={k % 2 ? 2 : 10} />
        ))}
      </Svg>
    </View>
  );
}
