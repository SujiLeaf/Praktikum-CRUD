import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFavorites } from '../../context/FavoriteContext';
import * as notes from '../../services/noteService';

export default function Favorit() {
  const router = useRouter();
  const { favs } = useFavorites();
  const [list, setList] = useState<notes.Note[]>([]);

  useFocusEffect(
    useCallback(() => {
      setList(notes.getAll());
    }, [])
  );

  const favNotes = list.filter(n => favs.includes(n.id));

  return (
    <View style={styles.container}>
      {favNotes.length === 0 ? (
        <Text>Belum ada catatan favorit. Tandai catatan di tab Catatan.</Text>
      ) : (
        <FlatList
          data={favNotes}
          keyExtractor={n => String(n.id)}
          renderItem={({ item }) => (
            <Pressable
              style={styles.card}
              onPress={() => router.push({ pathname: '/note/[id]', params: { id: String(item.id) } })}
            >
              <Text style={styles.title}>{item.title}</Text>
              <Text numberOfLines={2}>{item.content}</Text>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { padding: 12, borderRadius: 8, backgroundColor: '#f2f2f2', marginVertical: 4 },
  title: { fontWeight: 'bold', fontSize: 16 },
});