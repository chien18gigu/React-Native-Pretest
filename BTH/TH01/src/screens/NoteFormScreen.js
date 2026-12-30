import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';

const TAGS = ['Học tập', 'Công việc', 'Cá nhân'];

export default function NoteFormScreen({
  initialNote,
  onCancel,
  onSubmit,
}) {
  const isEditing = Boolean(initialNote);
  const [title, setTitle] = useState(initialNote?.title || '');
  const [tag, setTag] = useState(initialNote?.tag || 'Học tập');
  const [content, setContent] = useState(initialNote?.content || '');
  const [error, setError] = useState('');

  useEffect(() => {
    setTitle(initialNote?.title || '');
    setTag(initialNote?.tag || 'Học tập');
    setContent(initialNote?.content || '');
    setError('');
  }, [initialNote]);

  const handleSave = () => {
    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    if (!cleanTitle || !cleanContent) {
      setError('Vui lòng nhập đầy đủ tiêu đề và nội dung.');
      return;
    }

    onSubmit({
      id: initialNote?.id || String(Date.now()),
      title: cleanTitle,
      tag,
      content: cleanContent,
      updatedAt: new Date().toLocaleString('vi-VN'),
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScreenHeader
        title={isEditing ? 'Sửa ghi chú' : 'Tạo ghi chú'}
        backLabel="Hủy"
        onBack={onCancel}
      />

      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Text style={styles.label}>Tiêu đề</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Ví dụ: Ôn tập component tái sử dụng"
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.label}>Nhãn</Text>
        <View style={styles.tagRow}>
          {TAGS.map((item) => (
            <PrimaryButton
              key={item}
              title={item}
              variant={tag === item ? 'primary' : 'secondary'}
              onPress={() => setTag(item)}
            />
          ))}
        </View>

        <Text style={styles.label}>Nội dung</Text>
        <TextInput
          style={[styles.input, styles.textarea]}
          value={content}
          onChangeText={setContent}
          placeholder="Nhập nội dung chi tiết..."
          placeholderTextColor="#94a3b8"
          multiline
          textAlignVertical="top"
        />

        <View style={styles.footerActions}>
          <PrimaryButton title="Hủy" variant="secondary" onPress={onCancel} />
          <PrimaryButton
            title={isEditing ? 'Lưu thay đổi' : 'Thêm ghi chú'}
            onPress={handleSave}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  form: {
    padding: 16,
    gap: 10,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
    marginTop: 4,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#0f172a',
  },
  textarea: {
    minHeight: 150,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  error: {
    color: '#b91c1c',
    backgroundColor: '#fee2e2',
    padding: 10,
    borderRadius: 8,
    fontSize: 13,
    fontWeight: '600',
  },
  footerActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 12,
  },
});