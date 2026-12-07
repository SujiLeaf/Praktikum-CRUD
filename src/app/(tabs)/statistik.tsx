import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useFavorites } from '../../context/FavoriteContext';
import * as notes from '../../services/noteService';

export default function Statistik() {
  const { favs } = useFavorites();
  const [total, setTotal] = useState(0);
  const [totalFav, setTotalFav] = useState(0);

  useFocusEffect(
    useCallback(() => {
      const list = notes.getAll();
      setTotal(list.length);
      setTotalFav(list.filter(n => favs.includes(n.id)).length);
    }, [favs])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Statistik Catatan</Text>
      <Text style={styles.item}>Jumlah catatan: {total}</Text>
      <Text style={styles.item}>Jumlah favorit: {totalFav}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  item: { fontSize: 16, marginBottom: 6 },
});