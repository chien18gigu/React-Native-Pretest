import React, { useMemo, useState } from 'react';
import { SafeAreaView, StyleSheet, useWindowDimensions, View } from 'react-native';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';
import NoteListScreen from './src/screens/NoteListScreen';

const INITIAL_NOTES = [
  {
    id: '1',
    title: 'Kiến trúc đa màn hình',
    tag: 'Học tập',
    content:
      'Tách riêng màn hình danh sách, chi tiết và biểu mẫu; dùng chung PrimaryButton, ScreenHeader và EmptyState.',
    updatedAt: '30/12/2026 08:00',
  },
  {
    id: '2',
    title: 'Kiểm thử bố trí màn hình',
    tag: 'Công việc',
    content:
      'Trên màn hình hẹp (< 768px) chuyển đổi từng màn hình; trên tablet/web rộng (>= 768px) hiển thị song song danh sách và chi tiết.',
    updatedAt: '30/12/2026 08:05',
  },
];

export default function App() {
  const { width } = useWindowDimensions();
  const isWideScreen = width >= 768;

  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [selectedId, setSelectedId] = useState(INITIAL_NOTES[0]?.id || null);
  const [route, setRoute] = useState('list'); // 'list' | 'detail' | 'form'
  const [editingNote, setEditingNote] = useState(null);

  const selectedNote = useMemo(
    () => notes.find((n) => n.id === selectedId) || null,
    [notes, selectedId]
  );

  const handleSelectNote = (id) => {
    setSelectedId(id);
    if (!isWideScreen) {
      setRoute('detail');
    }
  };

  const handleOpenCreate = () => {
    setEditingNote(null);
    setRoute('form');
  };

  const handleOpenEdit = (note) => {
    setEditingNote(note);
    setRoute('form');
  };

  const handleSubmitNote = (noteData) => {
    setNotes((prev) => {
      const exists = prev.some((n) => n.id === noteData.id);
      return exists
        ? prev.map((n) => (n.id === noteData.id ? noteData : n))
        : [noteData, ...prev];
    });
    setSelectedId(noteData.id);
    setEditingNote(null);
    setRoute(isWideScreen ? 'list' : 'detail');
  };

  const handleDeleteNote = (id) => {
    const remaining = notes.filter((n) => n.id !== id);
    setNotes(remaining);
    const nextId = remaining[0]?.id || null;
    setSelectedId(nextId);
    if (!isWideScreen || !nextId) {
      setRoute('list');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      {route === 'form' ? (
        <NoteFormScreen
          initialNote={editingNote}
          onCancel={() => {
            setEditingNote(null);
            setRoute(isWideScreen ? 'list' : selectedNote ? 'detail' : 'list');
          }}
          onSubmit={handleSubmitNote}
        />
      ) : isWideScreen ? (
        <View style={styles.splitRow}>
          <View style={styles.sidebar}>
            <NoteListScreen
              notes={notes}
              selectedId={selectedId}
              onSelectNote={handleSelectNote}
              onOpenCreate={handleOpenCreate}
              isSplitView
            />
          </View>
          <View style={styles.mainPane}>
            <NoteDetailScreen
              note={selectedNote}
              onBack={() => setRoute('list')}
              onEdit={handleOpenEdit}
              onDelete={handleDeleteNote}
              showBackButton={false}
            />
          </View>
        </View>
      ) : route === 'detail' ? (
        <NoteDetailScreen
          note={selectedNote}
          onBack={() => setRoute('list')}
          onEdit={handleOpenEdit}
          onDelete={handleDeleteNote}
          showBackButton
        />
      ) : (
        <NoteListScreen
          notes={notes}
          selectedId={selectedId}
          onSelectNote={handleSelectNote}
          onOpenCreate={handleOpenCreate}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  splitRow: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: 340,
    borderRightWidth: 1,
    borderRightColor: '#e2e8f0',
  },
  mainPane: {
    flex: 1,
  },
});