import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getStats } from '../utils/XPStore';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const PROFILE_KEY = 'hp:user_profile';
const APP_PRIMARY = '#3D5AFE';

export default function StatsScreen({ navigation }) {
  const [profile, setProfile] = useState({ name: '', classYear: '', institution: '' });
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const pRaw = await AsyncStorage.getItem(PROFILE_KEY);
      if (pRaw) {
        setProfile(JSON.parse(pRaw));
      }
      const { xp: storedXp, streak: storedStreak } = await getStats();
      setXp(storedXp);
      setStreak(storedStreak);
    } catch (e) {
      console.error('StatsScreen:loadData', e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleEditProfile = () => {
    // Navigate to Setup screen for editing, then pop back
    navigation.navigate('Setup');
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingVertical: 24 }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* Profile Card */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Profile</Text>
          <TouchableOpacity onPress={handleEditProfile}>
            <Ionicons name="pencil" size={20} color={APP_PRIMARY} />
          </TouchableOpacity>
        </View>
        <Text style={styles.itemText}>Name: {profile.name || '—'}</Text>
        <Text style={styles.itemText}>Class / Year: {profile.classYear || '—'}</Text>
        <Text style={styles.itemText}>Institution: {profile.institution || '—'}</Text>
      </View>

      {/* Stats Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Stats</Text>
        <Text style={styles.statText}>Total XP: {xp}</Text>
        <Text style={styles.statText}>Current Streak: {streak} 🔥</Text>
      </View>
    </ScrollView>
  );
}

// --------------------------- STYLES --------------------------- //
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
  },
  card: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  itemText: {
    fontSize: 16,
    color: '#444',
    marginBottom: 4,
  },
  statText: {
    fontSize: 18,
    fontWeight: '600',
    color: APP_PRIMARY,
    marginBottom: 6,
  },
});
