// Иконки вкладок: простые линейные значки на react-native-svg, без отдельной библиотеки.
import type { ColorValue } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

export type IconName = 'index' | 'program' | 'map' | 'materials' | 'profile';

export function TabIcon({ name, color, size = 24 }: { name: IconName; color: ColorValue; size?: number }) {
  const p = { stroke: color, strokeWidth: 2, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === 'index' && <Path {...p} d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />}
      {name === 'program' && <><Rect {...p} x={3} y={5} width={18} height={16} rx={2} /><Path {...p} d="M3 10h18M8 3v4M16 3v4" /></>}
      {name === 'map' && <><Path {...p} d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><Circle {...p} cx={12} cy={9.5} r={2.5} /></>}
      {name === 'materials' && <><Path {...p} d="M6 3h8l5 5v13H6z" /><Path {...p} d="M14 3v5h5M9 13h7M9 17h7" /></>}
      {name === 'profile' && <><Circle {...p} cx={12} cy={8} r={4} /><Path {...p} d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>}
    </Svg>
  );
}
