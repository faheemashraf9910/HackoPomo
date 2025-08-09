import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Easing,
  Vibration,
} from 'react-native';
import { incrementAfterPomodoro } from '../utils/XPStore';
import { evaluateAndSave } from '../utils/AchievementEngine';



 

const POMODORO_LENGTH = 25 * 60; 
const COLORS = ['#FF5252', '#FF9800', '#FFC107', '#8BC34A', '#4CAF50'];

export default function PomodoroScreen() {
  const [secondsLeft, setSecondsLeft] = useState(POMODORO_LENGTH);
  const [running, setRunning] = useState(false);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);

  const progressAnim = useRef(new Animated.Value(0)).current; // 0 → 1 over session
  const colorAnim = progressAnim.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: COLORS,
  });

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [running]);

  useEffect(() => {
    if (secondsLeft === 0) {
      completePomodoro();
    }
  }, [secondsLeft]);

  useEffect(() => {
    if (running) {
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: secondsLeft * 1000,
        easing: Easing.linear,
        useNativeDriver: false,
      }).start();
    } else {
      progressAnim.stopAnimation();
    }
  }, [running]);

  const startTimer = () => setRunning(true);
  const pauseTimer = () => setRunning(false);
  const resetTimer = () => {
    setRunning(false);
    setSecondsLeft(POMODORO_LENGTH);
    progressAnim.setValue(0);
  };

  const completePomodoro = async () => {
    Vibration.vibrate();
    setRunning(false);
    try {
      const { xp: newXp, streak: newStreak } = await incrementAfterPomodoro();
      setXp(newXp);
      setStreak(newStreak);
      await evaluateAndSave();
    } catch {}
    setSecondsLeft(POMODORO_LENGTH);
    progressAnim.setValue(0);
  };

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return (
    <Animated.View style={[styles.container, { backgroundColor: colorAnim }]}>
      <View style={styles.statsContainer}>
        <Text style={styles.statsText}>XP: {xp}</Text>
        <Text style={styles.statsText}>Streak: {streak} 🔥</Text>
      </View>

      <Text style={styles.timerText}>{`${minutes}:${seconds}`}</Text>

      <View style={styles.controls}>
        {running ? (
          <PrimaryButton label="Pause" onPress={pauseTimer} />
        ) : (
          <PrimaryButton label="Start" onPress={startTimer} />
        )}
        <PrimaryButton label="Reset" onPress={resetTimer} disabled={running} />
      </View>
    </Animated.View>
  );
}

function PrimaryButton({ label, onPress, disabled }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      disabled={disabled}
      style={[styles.button, disabled && { opacity: 0.5 }]}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  statsContainer: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statsText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  timerText: {
    fontSize: 64,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 40,
  },
  controls: {
    flexDirection: 'row',
    gap: 16,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 8,
    backgroundColor: '#FFFFFF55',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
