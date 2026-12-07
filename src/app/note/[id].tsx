import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Button, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFavorites } from '../../context/FavoriteContext';
import * as notes from '../../services/noteService';

export default function NoteDetail() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { favs, dispatch } = useFavorites();
    const [note, setNote] = useState<notes. Note | null>(null);
    
    useEffect (() => {
        setNote (notes.getById(Number(id)));
    }, [id]);

    if (!note) {
        return (
          <View style={styles.container}>
              <Text>Catatan tidak ditemukan.</Text>;
            <Button title='Kembali' onPress ={() => router.back()} />
          </View>
    );
}

    const isFav = favs.includes (note.id);

    const confirmDelete = () => {
      Alert.alert('Hapus catatan', 'Yakin ingin menghapus catatan ini?', [
        { text: 'Batal', style: 'cancel' },
        {
        text: 'Hapus',
        style: 'destructive',
        onPress: () => { notes.remove(note.id); router.back(); },
        },
     ]);
    };

    return (
      <View style={styles.container}>
         <Text style={styles.title}>{note.title}</Text>
         <Text style={styles.content}>{note.content || '(tanpa isi)'}</Text>
         <Pressable onPress ={() => dispatch({ type: 'toggle', id: note.id })}>
           <Text style={styles.fav}>{isFav ? '★ Favorit': '☆ Tandai favorit'}
</Text>
      </Pressable>
      <View style={styles.row}>
        <Button title='Kembali' onPress ={() => router.back()} />
        <Button title='Hapus' color='#c0392b' onPress={confirmDelete} />
      </View>
    </View>
    );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16},
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 8},
  content: { fontSize: 16, marginBottom: 16 },
  fav: { marginBottom: 16 },
  row: { flexDirection: 'row', gap: 8},
});