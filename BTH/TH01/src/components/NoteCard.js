import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function NoteCard({ note, isSelected, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => onPress(note.id)}
      style={[styles.card, isSelected && styles.selectedCard]}
    >
      <View style={styles.topRow}>
        <Text style={styles.title} numberOfLines={1}>
          {note.title}
        </Text>
        <Text style={styles.badge}>{note.tag || 'Chung'}</Text>
      </View>
      <Text style={styles.preview} numberOfLines={2}>
        {note.content}
      </Text>
      <Text style={styles.meta}>Cập nhật: {note.updatedAt}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    gap: 6,
  },
  selectedCard: {
    borderColor: '#0f766e',
    backgroundColor: '#f0fdfa',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    flex: 1,
  },
  badge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0f766e',
    backgroundColor: '#ccfbf1',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  preview: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 18,
  },
  meta: {
    fontSize: 11,
    color: '#94a3b8',
  },
});