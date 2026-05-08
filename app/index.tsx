import { useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from 'react-native';

const light = {
  bg: '#f5f5f5',
  card: '#ffffff',
  headerBg: '#ffffff',
  text: '#1a1a1a',
  textSecondary: '#888',
  border: '#e5e5e5',
  inputBg: '#ffffff',
  inputBorder: '#ddd',
  placeholder: '#aaa',
  accent: '#2563eb',
  accentPressed: '#1d4ed8',
  accentText: '#000000',
  danger: '#dc2626',
  dangerPressed: '#b91c1c',
  dangerText: '#000000',
};

const dark = {
  bg: '#0a0a0a',
  card: '#1c1c1e',
  headerBg: '#1c1c1e',
  text: '#f5f5f5',
  textSecondary: '#888',
  border: '#2c2c2e',
  inputBg: '#2c2c2e',
  inputBorder: '#3a3a3c',
  placeholder: '#666',
  accent: '#60a5fa',
  accentPressed: '#3b82f6',
  accentText: '#ffffff',
  danger: '#f87171',
  dangerPressed: '#ef4444',
  dangerText: '#ffffff',
};

export default function HomeScreen() {
  const [input, setInput] = useState('');
  const [todos, setTodos] = useState<string[]>([]);
  const systemScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemScheme === 'dark');
  const c = isDark ? dark : light;

  function save() {
    if (input.trim() === '') return;
    setTodos([...todos, input.trim()]);
    setInput('');
  }

  function remove(index: number) {
    setTodos(todos.filter((_, i) => i !== index));
  }

  return (
    <View style={[styles.container, { backgroundColor: c.bg }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: c.headerBg, borderBottomColor: c.border }]}>
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.title, { color: c.text }]}>To-Do</Text><Text style={{ color: '#ffffff' }}>:()</Text>
            <Text style={[styles.subtitle, { color: c.textSecondary }]}>
              {todos.length} {todos.length === 1 ? 'task' : 'tasks'}
            </Text>
          </View>
          <Pressable
            style={[styles.themeButton, { backgroundColor: c.inputBg, borderColor: c.border }]}
            onPress={() => setIsDark(!isDark)}
          >
            <Text style={styles.themeButtonText}>{isDark ? '☀️' : '🌙'}</Text>
          </Pressable>
        </View>
      </View>

      {/* Input */}
      <View style={styles.inputRow}>
        <TextInput
          style={[styles.input, { backgroundColor: c.inputBg, borderColor: c.inputBorder, color: c.text }]}
          value={input}
          onChangeText={setInput}
          placeholder="What needs to be done?"
          placeholderTextColor={c.placeholder}
          onSubmitEditing={save}
          returnKeyType="done"
        />
        <Pressable
          style={({ pressed }) => [
            styles.addButton,
            { backgroundColor: pressed ? c.accentPressed : c.accent },
          ]}
          onPress={save}
        >
          <Text style={[styles.addButtonText, { color: c.accentText }]}>Add</Text>
        </Pressable>
      </View>

      {/* List */}
      <FlatList
        data={todos}
        keyExtractor={(_, i) => i.toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={[styles.emptyText, { color: c.textSecondary }]}>
              No tasks yet — add one above!
            </Text>
          </View>
        }
        renderItem={({ item, index }) => (
          <View style={[styles.todoCard, { backgroundColor: c.card, borderColor: c.border }]}>
            <Text style={[styles.todoText, { color: c.text }]}>{item}</Text>
            <Pressable
              style={({ pressed }) => [
                styles.deleteButton,
                { backgroundColor: pressed ? c.dangerPressed : c.danger },
              ]}
              onPress={() => remove(index)}
            >
              <Text style={[styles.deleteButtonText, { color: c.dangerText }]}>Delete</Text>
            </Pressable>
          </View>
        )}
      />
    </View >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 64,
    paddingBottom: 20,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  themeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeButtonText: {
    fontSize: 22,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  addButton: {
    borderRadius: 12,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 80,
  },
  emptyText: {
    fontSize: 16,
  },
  todoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginTop: 10,
  },
  todoText: {
    flex: 1,
    fontSize: 16,
  },
  deleteButton: {
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginLeft: 12,
  },
  deleteButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});
