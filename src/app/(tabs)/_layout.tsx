import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function DrawerLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer>
        <Drawer.Screen name='index' options={{ title: 'Catatan', drawerLabel: 'Catatan' }} />
        <Drawer.Screen name='favorit' options={{ title: 'Favorit', drawerLabel: 'Favorit' }} />
        <Drawer.Screen name='tentang' options={{ title: 'Tentang', drawerLabel: 'Tentang' }} />
        <Drawer.Screen name='statistik' options={{ title: 'Statistik', drawerLabel: 'Statistik' }} />
      </Drawer>
    </GestureHandlerRootView>
  );
}