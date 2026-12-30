import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import EmptyState from '../components/EmptyState';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';

export default function NoteDetailScreen({
  note,
  onBack,
  onEdit,
  onDelete,
  showBackButton = true,
}) {
  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Chi tiết ghi chú"
        backLabel="Danh sách"
        onBack={showBackButton ? onBack : null}
        actionLabel="Sửa"
        onAction={note ? () => onEdit(note) : null}
      />

      <ScrollView contentContainerStyle={styles.body}>
        {!note ? (
          <EmptyState message="Chọn một ghi chú để xem nội dung chi tiết." />
        ) : (
          <View style={styles.card}>
            <Text style={styles.tag}>{note.tag || 'Chung'}</Text>
            <Text style={styles.title}>{note.title}</Text>
            <Text style={styles.meta}>Cập nhật: {note.updatedAt}</Text>
            <Text style={styles.content}>{note.content}</Text>

            <View style={styles.actions}>
              <PrimaryButton
                title="Chỉnh sửa"
                variant="secondary"
                onPress={() => onEdit(note)}
              />
              <PrimaryButton
                title="Xóa ghi chú"
                variant="danger"
                onPress={() => onDelete(note.id)}
              />
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  body: {
    padding: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 10,
  },
  tag: {
    alignSelf: 'flex-start',
    fontSize: 12,
    fontWeight: '700',
    color: '#0f766e',
    backgroundColor: '#ccfbf1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
  },
  meta: {
    fontSize: 12,
    color: '#64748b',
  },
  content: {
    fontSize: 15,
    lineHeight: 24,
    color: '#1e293b',
    marginTop: 6,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
});