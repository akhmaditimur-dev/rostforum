import { ScrollView, Text, View } from 'react-native';
import { LEVELS, levelOf, useMe } from '@/store';
import { c, card } from '@/theme';

export default function Profile() {
  const { me } = useMe();
  const L = levelOf(me.points);
  const pct = L.to ? Math.round(((me.points - L.from) / (L.to - L.from)) * 100) : 100;
  return (
    <ScrollView style={{ backgroundColor: c.white }} contentContainerStyle={{ padding: 16 }}>
      <View style={card}>
        <Text style={{ fontSize: 40, fontWeight: '800', color: c.teal }}>{me.points}</Text>
        <Text style={{ color: c.muted }}>баллов · уровень «{L.name}»</Text>
        <View style={{ height: 10, borderRadius: 5, backgroundColor: c.mist2, marginTop: 12, overflow: 'hidden' }}>
          <View style={{ width: `${pct}%`, height: '100%', backgroundColor: c.blue }} />
        </View>
        <Text style={{ color: c.soft, fontSize: 13, marginTop: 6 }}>{L.to ? `До следующего уровня: ${L.to - me.points}` : 'Максимальный уровень'}</Text>
      </View>
      <Text style={{ fontSize: 18, fontWeight: '800', color: c.ink, marginVertical: 8 }}>Уровни</Text>
      {LEVELS.map(([from, name]) => (
        <View key={name} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderTopWidth: 1, borderTopColor: c.line }}>
          <Text style={{ fontWeight: '700', color: name === L.name ? c.blue : c.ink }}>{name}</Text>
          <Text style={{ color: c.soft }}>от {from}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
