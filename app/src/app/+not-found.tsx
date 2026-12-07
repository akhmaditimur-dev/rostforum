// Страница «не найдено» на русском вместо стандартной английской.
import { Linking, Platform, Text, View } from 'react-native';
import { c, leaf } from '@/theme';

// Главная сайта — это public/index.html, а не экран приложения, поэтому уходим обычным переходом.
const toSite = () => { if (Platform.OS === 'web') window.location.href = '/'; else Linking.openURL('https://rostforum.expo.app/'); };

export default function NotFound() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: c.white }}>
      <View style={{ backgroundColor: c.mist, padding: 24, maxWidth: 420, ...leaf }}>
        <Text style={{ fontSize: 22, fontWeight: '800', color: c.ink }}>Страница не найдена</Text>
        <Text style={{ color: c.muted, marginTop: 6 }}>Возможно, ссылка устарела или в адресе опечатка.</Text>
        <Text accessibilityRole="link" onPress={toSite} style={{ color: c.blue, fontWeight: '700', marginTop: 14 }}>На главную Платформы РОСТ</Text>
      </View>
    </View>
  );
}
