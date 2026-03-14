import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { addNote } from '../utils/storage';
import { ChevronLeft } from 'lucide-react-native';

const CreateNoteScreen = ({ navigation }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSave = async () => {
    if (!title) {
      Alert.alert('Error', 'Title is required');
      return;
    }
    await addNote({ title, content });
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Note</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={styles.saveBtn}>Save</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.contentContainer}>
        <TextInput
          style={styles.titleInput}
          placeholder="Note Title"
          value={title}
          onChangeText={setTitle}
          placeholderTextColor={COLORS.textSecondary}
        />
        <TextInput
          style={styles.contentInput}
          placeholder="Start typing..."
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
          placeholderTextColor={COLORS.textSecondary}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SIZES.padding,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: { fontSize: SIZES.fontMd, fontWeight: '700', color: COLORS.text },
  saveBtn: { color: COLORS.primary, fontWeight: '700', fontSize: SIZES.fontMd },
  contentContainer: { flex: 1, padding: SIZES.padding },
  titleInput: {
    fontSize: SIZES.fontLg,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 20,
    padding: 0,
  },
  contentInput: {
    fontSize: SIZES.fontMd,
    color: COLORS.text,
    flex: 1,
    padding: 0,
  },
});

export default CreateNoteScreen;
