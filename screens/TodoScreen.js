import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * TodoScreen
 * -----------------------------------------------------
 * Simple to-do list that persists using AsyncStorage.
 * Features:
 *   • Add new tasks
 *   • Toggle completion status
 *   • Delete tasks
 *   • Colorful UI consistent with HackoPomo palette
 */

const STORAGE_KEY = 'hp:todos';
const APP_PRIMARY = '#3D5AFE';

export default function TodoScreen() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  // --------------------------- STORAGE --------------------------- //
  const loadTodos = async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      setTodos(raw ? JSON.parse(raw) : []);
    } catch (e) {
      console.error('Todo:load', e);
    }
  };

  const saveTodos = async (next) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.error('Todo:save', e);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  // --------------------------- ACTIONS --------------------------- //
  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    const next = [
      ...todos,
      { id: Date.now().toString(), text, done: false },
    ];
    setTodos(next);
    saveTodos(next);
    setInput('');
  };

  const toggleTodo = (id) => {
    const next = todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
    setTodos(next);
    saveTodos(next);
  };

  const deleteTodo = (id) => {
    const next = todos.filter((t) => t.id !== id);
    setTodos(next);
    saveTodos(next);
  };

  // --------------------------- RENDER --------------------------- //
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.todoItem, item.done && styles.todoItemDone]}
      onPress={() => toggleTodo(item.id)}
      onLongPress={() => deleteTodo(item.id)}
    >
      <Text style={[styles.todoText, item.done && styles.todoTextDone]}>
        {item.text}
      </Text>
    </TouchableOpacity>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.title}>Your Tasks</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.textInput}
          placeholder="Add a new task"
          placeholderTextColor="#999"
          value={input}
          onChangeText={setInput}
          onSubmitEditing={addTodo}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addTodo}>
          <Text style={styles.addBtnText}>＋</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingVertical: 20 }}
        ListEmptyComponent={<Text style={styles.emptyText}>Nothing here yet ✨</Text>}
      />
    </KeyboardAvoidingView>
  );
}

// --------------------------- STYLES --------------------------- //
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 16,
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111',
  },
  addBtn: {
    marginLeft: 12,
    backgroundColor: APP_PRIMARY,
    borderRadius: 8,
    paddingHorizontal: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addBtnText: {
    fontSize: 26,
    color: '#fff',
    lineHeight: 26,
  },
  todoItem: {
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    marginBottom: 12,
  },
  todoItemDone: {
    backgroundColor: '#C8E6C9',
  },
  todoText: {
    fontSize: 16,
    color: '#333',
  },
  todoTextDone: {
    textDecorationLine: 'line-through',
    color: '#777',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 40,
  },
});
