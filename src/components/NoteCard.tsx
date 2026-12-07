import { Button, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFavorites } from '../context/FavoriteContext';
import type { Note } from '../services/noteService';

type Props = {
  note: Note;
  onOpen: (id: number) => void;
  onEdit: (note: Note) => void;
  onDelete: (id: number) => void;
};

export default function NoteCard({ note, onOpen, onEdit, onDelete }: Props) {
  const { favs, dispatch } = useFavorites();
  const isFav = favs.includes(note.id);

  return (
    <View style={styles.card}>
      <Pressable onPress={() => onOpen(note.id)}>
        <Text style={styles.title}>{note.title}</Text>
        <Text numberOfLines={2}>{note.content}</Text>
      </Pressable>
      <Pressable onPress={() => dispatch({ type: 'toggle', id: note.id })}>
        <Text style={styles.fav}>{isFav ? '* Favorit':' Tandai favorit'}
</Text>
      </Pressable>
      <View style={styles.row}>
      <Button title='Edit' onPress ={() => onEdit (note)} />
      <Button title='Hapus' onPress ={() => onDelete (note.id)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 12, borderRadius: 8, backgroundColor: '#f2f2f2', marginVertical: 4 },
  title: { fontWeight: 'bold', fontSize: 16},
  fav: { marginTop: 6 },
  row: { flexDirection: 'row', gap: 8, marginTop: 8},
});