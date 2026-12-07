import { Tabs } from 'expo-router';
import { useEffect, useState } from 'react';
import { hasWebAccess, leaveToSite } from '@/access';
import { TabIcon, type IconName } from '@/icons';
import { c } from '@/theme';

const tab = (name: IconName, title: string) => (
  <Tabs.Screen key={name} name={name} options={{ title, tabBarIcon: ({ color }) => <TabIcon name={name} color={color} /> }} />
);

export default function TabsLayout() {
  // Проверяем доступ после загрузки страницы: при сборке сайта localStorage ещё нет.
  const [ok, setOk] = useState(false);
  useEffect(() => { if (hasWebAccess()) setOk(true); else leaveToSite(); }, []);
  if (!ok) return null;
  return (
    <Tabs screenOptions={{ headerTitleStyle: { color: c.ink, fontWeight: '800' }, tabBarActiveTintColor: c.blue, tabBarInactiveTintColor: c.soft, tabBarLabelStyle: { fontWeight: '700' } }}>
      {[tab('index', 'Главная'), tab('program', 'Программа'), tab('map', 'Карта'), tab('materials', 'Материалы'), tab('profile', 'Профиль')]}
    </Tabs>
  );
}
