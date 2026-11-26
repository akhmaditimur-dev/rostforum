import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { docs, partners, speakers } from '@/data/seed';
import { c, card } from '@/theme';

const tabs = [['speakers', 'Спикеры'], ['partners', 'Партнёры'], ['docs', 'Документы']] as const;

export default function Materials() {
  const [tab, setTab] = useState<(typeof tabs)[number][0]>('speakers');
  return (
    <ScrollView style={{ backgroundColor: c.white }} contentContainerStyle={{ padding: 16 }}>
      <View style={{ flexDirection: 'row', gap: 6, marginBottom: 12 }}>
        {tabs.map(([k, n]) => (
          <Pressable key={k} onPress={() => setTab(k)} style={{ flex: 1, alignItems: 'center', padding: 10, borderRadius: 12, borderWidth: 1.5, borderColor: tab === k ? c.blue : c.line, backgroundColor: tab === k ? c.blue : c.white }}>
            <Text style={{ fontWeight: '700', color: tab === k ? c.white : c.muted }}>{n}</Text>
          </Pressable>
        ))}
      </View>
      {tab === 'speakers' && speakers.map(s => (
        <View key={s.id} style={[card, { flexDirection: 'row', gap: 12, alignItems: 'center' }]}>
          <View style={{ width: 44, height: 44, backgroundColor: c.blue, alignItems: 'center', justifyContent: 'center', borderTopLeftRadius: 22, borderBottomLeftRadius: 22, borderBottomRightRadius: 22 }}>
            <Text style={{ color: c.white, fontWeight: '800' }}>{s.name[0]}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: '700', color: c.ink }}>{s.name}</Text>
            <Text style={{ color: c.soft }}>{s.role}, {s.company}</Text>
          </View>
        </View>
      ))}
      {tab === 'partners' && partners.map(p => <View key={p} style={[card, { alignItems: 'center', paddingVertical: 22 }]}><Text style={{ fontWeight: '800', color: c.muted }}>{p}</Text></View>)}
      {tab === 'docs' && docs.map(d => (
        <View key={d.id} style={card}>
          <Text style={{ color: c.teal, fontWeight: '700', fontSize: 12 }}>{d.type.toUpperCase()}</Text>
          <Text style={{ fontWeight: '700', color: c.ink, marginTop: 4 }}>{d.title}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
