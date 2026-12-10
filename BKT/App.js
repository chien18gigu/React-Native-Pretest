import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';

export default function App() {
  const [text, setText] = useState('');
  const [saved, setSaved] = useState('');

  const clear = () => {
    setText('');
    setSaved('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ghi nhớ nhanh</Text>
      <TextInput style={styles.input} value={text} onChangeText={setText} placeholder="Nhập ghi nhớ..." />
      <View style={styles.row}>
        <Button title="Lưu" onPress={() => setSaved(text.trim())} />
        <Button title="Xóa" color="red" onPress={clear} />
      </View>
      <Text style={styles.box}>{saved || 'Chưa lưu nội dung'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  input: { borderWidth: 1, padding: 8, marginBottom: 12 },
  row: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  box: { borderWidth: 1, padding: 12, minHeight: 50 },
});
