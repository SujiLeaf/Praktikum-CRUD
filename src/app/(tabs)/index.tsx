import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import NoteCard from '../../components/NoteCard';
import { useFavorites } from '../../context/FavoriteContext';
import { migrate } from '../../db/database';
import * as notes from '../../services/noteService';

export default function Home() {
  const router = useRouter();
  const [list, setList] = useState<notes.Note[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editId, setEditId] = useState<number | null>(null);
  const { favs } = useFavorites();

  const load = () => setList(notes.getAll());

  useFocusEffect(
    useCallback(() => {
      migrate();
      setList(notes.getAll());
    }, [])
  );

  const save = () => {
    if (title.trim().length < 3) {
      Alert.alert('Validasi', 'Judul minimal 3 karakter');
      return;
    }
    if (editId) notes.update(editId, title, content);
    else notes.create(title, content);
    setTitle(''); setContent(''); setEditId(null); load();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sub}>Favorit: {favs.length}</Text>
      <TextInput placeholder='Judul' value={title} onChangeText={setTitle} style={styles.input} />
      <TextInput placeholder='Isi catatan' value={content} onChangeText={setContent} style={styles.input} />
      <Button title={editId ? 'Simpan Perubahan' : 'Tambah'} onPress={save} />
      
      <FlatList
        data={list}
        keyExtractor={n => String(n.id)}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onOpen={id => router.push({ pathname: '/note/[id]', params: { id: String(id) } })}
            onEdit={n => router.push({ pathname: '/note/edit/[id]', params: { id: String(n.id) } })}
            onDelete={id => { notes.remove(id); load(); }}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  sub: { marginBottom: 12 },
  input: { borderWidth: 1, padding: 8, marginBottom: 8, borderRadius: 6 },
});