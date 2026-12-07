import { Stack } from 'expo-router';
import { FavoriteProvider } from '../context/FavoriteContext';

export default function RootLayout() {
  return (
    <FavoriteProvider>
      <Stack>
        <Stack.Screen name='(tabs)' options={{ headerShown: false }} />
        <Stack.Screen name='note/[id]' options={{ title: 'Detail Catatan' }} />
        <Stack.Screen name='note/edit/[id]' options={{ title: 'Edit Catatan' }} />
      </Stack>
    </FavoriteProvider>
  );
}