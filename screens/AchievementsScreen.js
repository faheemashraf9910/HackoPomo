import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Animated,
  Easing,
  RefreshControl,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { getAllAchievements, subscribe } from '../utils/AchievementEngine';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 48;
const APP_PRIMARY = '#3D5AFE';

/**
 * AchievementsScreen
 * -------------------------------------------------------------
 * Displays all achievements/badges along with progress bars and
 * confetti burst animation when a new badge is earned.
 *
 * The screen subscribes to `AchievementEngine` updates so it can
 * animate newly earned achievements immediately.
 */

export default function AchievementsScreen() {
  const [achievements, setAchievements] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const confettiAnim = useRef(new Animated.Value(0)).current;

  const load = async () => {
    const data = await getAllAchievements();
    setAchievements(data);
  };

  useFocusEffect(
    useCallback(() => {
      load();
      const unsub = subscribe(() => {
        load();
        burstConfetti();
      });
      return unsub;
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  const burstConfetti = () => {
    confettiAnim.setValue(0);
    Animated.timing(confettiAnim, {
      toValue: 1,
      duration: 1200,
      easing: Easing.out(Easing.exp),
      useNativeDriver: true,
    }).start();
  };

  const renderItem = ({ item }) => (
    <AchievementCard achievement={item} />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={achievements}
        keyExtractor={(a) => a.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingVertical: 20, paddingHorizontal: 24 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      />
      <ConfettiBurst anim={confettiAnim} />
    </View>
  );
}

/**
 * AchievementCard
 * -------------------------------------------------------------
 * Individual achievement row showing icon, title, description,
 * and progress bar if not yet achieved.
 */
function AchievementCard({ achievement }) {
  const progress = achievement.progress / achievement.threshold;
  const progressAnim = useRef(new Animated.Value(progress)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 600,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  const barWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.card}>
      <View style={styles.iconWrapper}>
        <Text style={styles.iconText}>{achievement.icon}</Text>
      </View>
      <View style={styles.contentWrapper}>
        <Text style={styles.title}>{achievement.title}</Text>
        <Text style={styles.desc}>{achievement.description}</Text>
        {achievement.earned ? (
          <View style={styles.badgeEarnedWrapper}>
            <Ionicons name="checkmark-circle" size={20} color={APP_PRIMARY} />
            <Text style={styles.badgeEarnedText}>Earned</Text>
          </View>
        ) : (
          <View style={styles.progressWrapper}>
            <Animated.View style={[styles.progressBar, { width: barWidth }]} />
          </View>
        )}
      </View>
    </View>
  );
}

/**
 * ConfettiBurst
 * -------------------------------------------------------------
 * Simple confetti burst animation using Animated API.
 */
function ConfettiBurst({ anim }) {
  const pieces = Array.from({ length: 15 });

  return pieces.map((_, i) => {
    const rotate = anim.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', `${Math.random() * 720 - 360}deg`],
    });
    const translateY = anim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, -(Math.random() * 200 + 100)],
    });
    const translateX = anim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, Math.random() * 200 - 100],
    });
    const opacity = anim.interpolate({
      inputRange: [0, 0.8, 1],
      outputRange: [1, 1, 0],
    });

    const style = {
      position: 'absolute',
      top: 0,
      left: width / 2,
      width: 8,
      height: 8,
      backgroundColor: randomColor(),
      borderRadius: 2,
      transform: [{ translateX }, { translateY }, { rotate }],
      opacity,
    };
    return <Animated.View key={i} style={style} pointerEvents="none" />;
  });
}

function randomColor() {
  const palette = ['#FF5722', '#FFC107', '#8BC34A', '#2196F3', '#9C27B0'];
  return palette[Math.floor(Math.random() * palette.length)];
}

// --------------------------- STYLES --------------------------- //
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  card: {
    width: CARD_WIDTH,
    flexDirection: 'row',
    padding: 16,
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  iconWrapper: {
    width: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 32,
  },
  contentWrapper: {
    flex: 1,
    marginLeft: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  desc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  progressWrapper: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ddd',
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: APP_PRIMARY,
  },
  badgeEarnedWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  badgeEarnedText: {
    marginLeft: 6,
    fontSize: 14,
    color: APP_PRIMARY,
    fontWeight: '600',
  },
});
