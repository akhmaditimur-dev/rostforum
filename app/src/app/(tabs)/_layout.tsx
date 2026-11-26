import { Tabs } from 'expo-router';
import { c } from '@/theme';

const tab = (name: string, title: string) => <Tabs.Screen key={name} name={name} options={{ title }} />;

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerTitleStyle: { color: c.ink, fontWeight: '800' }, tabBarActiveTintColor: c.blue, tabBarInactiveTintColor: c.soft, tabBarLabelStyle: { fontWeight: '700' } }}>
      {[tab('index', 'Главная'), tab('program', 'Программа'), tab('map', 'Карта'), tab('materials', 'Материалы'), tab('profile', 'Профиль')]}
    </Tabs>
  );
}
