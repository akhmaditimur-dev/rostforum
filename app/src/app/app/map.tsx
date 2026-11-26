import { useState } from 'react';
import { Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import Svg, { G, Rect, Text as SvgText } from 'react-native-svg';
import { event, sessions, zones } from '@/data/seed';
import { c, card } from '@/theme';

const fill = { hall: '#C9DCF4', expo: '#D6EFF3', net: '#FCE7C5', service: '#E1ECF0' } as const;

export default function MapScreen() {
  const [floor, setFloor] = useState(event.floors[0]);
  const [zone, setZone] = useState<string | null>(null);
  const w = Math.min(useWindowDimensions().width, 480) - 32;
  const sel = zones.find(z => z.id === zone);
  return (
    <ScrollView style={{ backgroundColor: c.white }} contentContainerStyle={{ padding: 16 }}>
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
        {event.floors.map(f => (
          <Pressable key={f} onPress={() => { setFloor(f); setZone(null); }} style={{ paddingVertical: 8, paddingHorizontal: 16, borderRadius: 999, borderWidth: 1.5, borderColor: floor === f ? c.ink : c.line, backgroundColor: floor === f ? c.ink : c.white }}>
            <Text style={{ fontWeight: '700', color: floor === f ? c.white : c.muted }}>{f}</Text>
          </Pressable>
        ))}
      </View>
      <View style={{ borderWidth: 1.5, borderColor: c.line, borderRadius: 16, backgroundColor: c.mist, overflow: 'hidden' }}>
        <Svg width={w} height={(w * 70) / 100} viewBox="0 0 100 70">
          {zones.filter(z => z.floor === floor).map(z => (
            <G key={z.id} onPress={() => setZone(z.id)}>
              <Rect x={z.x} y={z.y} width={z.w} height={z.h} rx={1.5} fill={fill[z.kind]} stroke={zone === z.id ? c.ink : '#fff'} strokeWidth={zone === z.id ? 1 : 0.5} />
              <SvgText x={z.x + z.w / 2} y={z.y + z.h / 2 + 1} fontSize={z.w < 20 ? 2.6 : 3.4} fontWeight="700" fontFamily="sans-serif" fill={c.ink} textAnchor="middle">{z.name}</SvgText>
            </G>
          ))}
        </Svg>
      </View>
      <View style={[card, { marginTop: 14 }]}>
        {sel ? (
          <>
            <Text style={{ fontWeight: '800', color: c.ink, fontSize: 16 }}>{sel.name}</Text>
            {sessions.filter(s => s.zone === sel.id).map(s => (
              <Text key={s.id} style={{ color: c.muted, marginTop: 6 }}>{s.day}, {s.start}–{s.end}: {s.title}</Text>
            ))}
          </>
        ) : <Text style={{ color: c.soft }}>Нажмите на зону, чтобы увидеть, какие сессии там проходят</Text>}
      </View>
    </ScrollView>
  );
}
