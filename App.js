import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList } from 'react-native';
import { initDB, getNotes, addNote, deleteNote } from './database';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  // Initialisation de la base et chargement des notes
  useEffect(() => {
    (async () => {
      await initDB();
      const data = await getNotes();
      setNotes(data);
    })();
  }, []);

  // Ajouter une note
  const handleAdd = async () => {
    if (text.length > 0) {
      await addNote(text);
      const data = await getNotes();
      setNotes(data);
      setText("");
    }
  };

  // Supprimer une note
  const handleDelete = async (id) => {
    await deleteNote(id);
    const data = await getNotes();
    setNotes(data);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📒 Mes Notes</Text>
      <StatusBar style="auto" />

      <TextInput
        placeholder="Nouvelle note..."
        value={text}
        onChangeText={setText}
        style={styles.input}
      />
      <Button title="Ajouter" onPress={handleAdd} />

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text
            style={styles.note}
            onPress={() => handleDelete(item.id)}
          >
            {item.text} ✖
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 20,
    marginTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginVertical: 10,
    borderRadius: 5,
  },
  note: {
    fontSize: 18,
    marginVertical: 5,
    padding: 8,
    backgroundColor: '#e6f0ff',
    borderRadius: 5,
  },
});
