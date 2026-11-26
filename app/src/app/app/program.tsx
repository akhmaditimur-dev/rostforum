import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { event, sessions, zones, type Session } from '@/data/seed';
import { useMe } from '@/store';
import { c } from '@/theme';

const mins = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const byTime = (a: Session, b: Session) => event.days.indexOf(a.day) - event.days.indexOf(b.day) || mins(a.start) - mins(b.start);

function Row({ s, showDay }: { s: Session; showDay?: boolean }) {
  const { me, toggleMine } = useMe();
  const on = me.mine.includes(s.id);
  const clash = on && sessions.some(o => o.id !== s.id && me.mine.includes(o.id) && o.day === s.day && mins(o.start) < mins(s.end) && mins(s.start) < mins(o.end));
  const zone = zones.find(z => z.id === s.zone)?.name;
  return (
    <View style={{ flexDirection: 'row', gap: 12, paddingVertical: 12, borderTopWidth: 1, borderTopColor: c.line, backgroundColor: clash ? '#FFF3F2' : undefined }}>
      <View style={{ width: 52 }}>
        <Text style={{ fontWeight: '800', color: c.teal }}>{s.start}</Text>
        <Text style={{ color: c.soft, fontSize: 12 }}>{s.end}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontWeight: '700', color: c.ink, fontSize: 15 }}>{s.title}</Text>
        <Text style={{ color: c.soft, fontSize: 13, marginTop: 2 }}>{[s.format, zone, showDay ? s.day : ''].filter(Boolean).join(' · ')}</Text>
        {clash && <Text style={{ color: '#B3261E', fontWeight: '700', fontSize: 12, marginTop: 2 }}>Пересекается с другой сессией в вашем расписании</Text>}
      </View>
      <Pressable onPress={() => toggleMine(s.id)} accessibilityRole="button" accessibilityLabel={on ? 'Убрать из моего расписания' : 'Добавить в моё расписание'}
        style={{ width: 40, height: 40, borderRadius: 20, borderWidth: 1.5, borderColor: on ? c.apricot : c.line, backgroundColor: on ? c.apricot : c.white, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 20, color: on ? c.ink : c.soft }}>{on ? '✓' : '+'}</Text>
      </Pressable>
    </View>
  );
}

export default function Program() {
  const [day, setDay] = useState(event.days[0]);
  const { me } = useMe();
  const mine = sessions.filter(s => me.mine.includes(s.id)).sort(byTime);
  return (
    <ScrollView style={{ backgroundColor: c.white }} contentContainerStyle={{ padding: 16 }}>
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 8 }}>
        {event.days.map(d => (
          <Pressable key={d} onPress={() => setDay(d)} style={{ paddingVertical: 8, paddingHorizontal: 16, borderRadius: 999, borderWidth: 1.5, borderColor: day === d ? c.ink : c.line, backgroundColor: day === d ? c.ink : c.white }}>
            <Text style={{ fontWeight: '700', color: day === d ? c.white : c.muted }}>{d}</Text>
          </Pressable>
        ))}
      </View>
      {sessions.filter(s => s.day === day).sort(byTime).map(s => <Row key={s.id} s={s} />)}
      <Text style={{ fontSize: 18, fontWeight: '800', color: c.ink, marginTop: 24 }}>Моё расписание ({mine.length})</Text>
      {mine.length ? mine.map(s => <Row key={s.id} s={s} showDay />) : <Text style={{ color: c.soft, paddingVertical: 12 }}>Нажмите «+» рядом с сессией, чтобы добавить её сюда</Text>}
    </ScrollView>
  );
}
