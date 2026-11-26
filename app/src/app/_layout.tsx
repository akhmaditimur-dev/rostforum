import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { MeProvider } from '@/store';

export default function Root() {
  return (
    <MeProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }} />
    </MeProvider>
  );
}
