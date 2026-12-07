import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import * as notes from '../../../services/noteService';

export default function EditNote() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [found, setFound] = useState(true);

  useEffect(() => {
    const note = notes.getById(Number(id));
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    } else {
      setFound(false);
    }
  }, [id]);

  const save = () => {
    if (title.trim().length < 3) {
      Alert.alert('Validasi', 'Judul minimal 3 karakter');
      return;
    }
    notes.update(Number(id), title, content);
    router.back();
  };

  if (!found) {
    return (
      <View style={styles.container}>
        <Text>Catatan tidak ditemukan.</Text>
        <Button title='Kembali' onPress={() => router.back()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput placeholder='Judul' value={title} onChangeText={setTitle} style={styles.input} />
      <TextInput placeholder='Isi catatan' value={content} onChangeText={setContent} style={styles.input} />
      <View style={styles.row}>
        <Button title='Batal' onPress={() => router.back()} />
        <Button title='Simpan' onPress={save} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: { borderWidth: 1, padding: 8, marginBottom: 8, borderRadius: 6 },
  row: { flexDirection: 'row', gap: 8 },
});