import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  // Load persisted preferences on mount
  useEffect(() => {
    (async () => {
      try {
        const storedDark = await AsyncStorage.getItem('darkMode');
        const storedNotif = await AsyncStorage.getItem('notifications');
        if (storedDark !== null) setDarkMode(JSON.parse(storedDark));
        if (storedNotif !== null) setNotifications(JSON.parse(storedNotif));
      } catch (e) {
        console.log('Error loading settings', e);
      }
    })();
  }, []);

  const toggleDarkMode = async (value) => {
    try {
      setDarkMode(value);
      await AsyncStorage.setItem('darkMode', JSON.stringify(value));
    } catch (e) {
      console.log('Error saving dark mode', e);
    }
  };

  const toggleNotifications = async (value) => {
    try {
      setNotifications(value);
      await AsyncStorage.setItem('notifications', JSON.stringify(value));
    } catch (e) {
      console.log('Error saving notifications', e);
    }
  };

  const resetData = async () => {
    try {
      await AsyncStorage.clear();
      setDarkMode(false);
      setNotifications(true);
      Alert.alert('Reset', 'All local data cleared');
    } catch (e) {
      console.log('Error clearing storage', e);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>Dark Mode</Text>
        <Switch value={darkMode} onValueChange={toggleDarkMode} />
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Notifications</Text>
        <Switch value={notifications} onValueChange={toggleNotifications} />
      </View>
      <TouchableOpacity style={styles.resetButton} onPress={resetData}>
        <Text style={styles.resetText}>Reset App Data</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 12,
  },
  label: {
    fontSize: 18,
    color: '#333',
  },
  resetButton: {
    marginTop: 32,
    padding: 12,
    backgroundColor: '#FF5252',
    borderRadius: 8,
    alignItems: 'center',
  },
  resetText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
