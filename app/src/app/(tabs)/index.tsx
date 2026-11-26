import { ScrollView, Text, View } from 'react-native';
import { announcements, event } from '@/data/seed';
import { c, card, leaf } from '@/theme';

export default function Home() {
  const list = [...announcements].sort((a, b) => Number(b.pinned) - Number(a.pinned));
  return (
    <ScrollView style={{ backgroundColor: c.white }} contentContainerStyle={{ padding: 16 }}>
      <View style={{ backgroundColor: c.ink, padding: 22, marginBottom: 16, ...leaf }}>
        <Text style={{ color: '#9FD9E3', fontWeight: '700', fontSize: 12, letterSpacing: 1.5 }}>{(event.date + ' · ' + event.city).toUpperCase()}</Text>
        <Text style={{ color: c.white, fontSize: 24, fontWeight: '800', marginTop: 6 }}>{event.name}</Text>
        <Text style={{ color: '#CBD6EE', marginTop: 4 }}>{event.slogan}</Text>
      </View>
      <Text style={{ fontSize: 18, fontWeight: '800', color: c.ink, marginBottom: 8 }}>Объявления</Text>
      {list.map(a => (
        <View key={a.id} style={[card, a.pinned && { borderColor: c.apricot, backgroundColor: '#FFF9EE' }]}>
          <Text style={{ fontWeight: '700', color: c.ink }}>{a.pinned ? '📌 ' : ''}{a.title}</Text>
          <Text style={{ color: c.muted, marginTop: 2 }}>{a.text}</Text>
        </View>
      ))}
      <Text style={{ fontSize: 18, fontWeight: '800', color: c.ink, marginVertical: 8 }}>Контакты организаторов</Text>
      <View style={card}><Text style={{ color: c.muted }}>{event.contact}</Text></View>
    </ScrollView>
  );
}
