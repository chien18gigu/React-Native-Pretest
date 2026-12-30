import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import EmptyState from '../components/EmptyState';
import NoteCard from '../components/NoteCard';
import ScreenHeader from '../components/ScreenHeader';

export default function NoteListScreen({
  notes,
  selectedId,
  onSelectNote,
  onOpenCreate,
  isSplitView = false,
}) {
  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Ghi chú"
        subtitle={`${notes.length} mục`}
        actionLabel="+ Mới"
        onAction={onOpenCreate}
      />

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            isSelected={isSplitView && item.id === selectedId}
            onPress={onSelectNote}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            message="Chưa có ghi chú nào. Hãy tạo ghi chú đầu tiên."
            actionLabel="Tạo ghi chú"
            onAction={onOpenCreate}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  list: {
    padding: 14,
    gap: 10,
  },
});