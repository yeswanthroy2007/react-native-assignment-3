import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { Trash2 } from 'lucide-react-native';

const NoteCard = ({ note, onDelete }) => {
  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>{note.title}</Text>
        <Text style={styles.preview} numberOfLines={2}>{note.content}</Text>
      </View>
      <TouchableOpacity onPress={() => onDelete(note.id)} style={styles.deleteBtn}>
        <Trash2 size={20} color={COLORS.danger} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    padding: SIZES.padding,
    borderRadius: SIZES.radius,
    marginBottom: SIZES.padding,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: SIZES.fontMd,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  preview: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
  },
  deleteBtn: {
    padding: 8,
    marginLeft: 10,
  },
});

export default NoteCard;
