import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function Tentang() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Catatan Kuliah</Text>
      <Text>Aplikasi latihan React Native dengan Expo Router.</Text>
      <Link href='/favorit' style={styles.link}>Buka daftar favorit</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  link: { marginTop: 16, color: '#0a7ea4' },
});