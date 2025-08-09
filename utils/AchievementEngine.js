// AchievementEngine.js
// -------------------------------------------------------------
// Central registry & evaluator for HackoPomo achievements.
// Provides:
//    getAllAchievements() -> returns metadata including earned flag & progress
//    evaluateAndSave() -> evaluates current stats, marks new achievements as earned
//    subscribe(callback) -> listeners for when achievements are updated.
//
// Achievements are persisted in AsyncStorage under key hp:achievements
// so they remain unlocked after app restarts.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { getStats } from './XPStore';

const STORAGE_KEY = 'hp:achievements';
const subscribers = new Set();

// Predefined achievements list. Criteria can be of type 'xp', 'streak', 'pomodoros'
const ACHIEVEMENTS = [
  {
    id: 'first_pomodoro',
    title: 'First Pomodoro',
    description: 'Complete your very first Pomodoro session.',
    type: 'pomodoros',
    threshold: 1,
    icon: '',
  },
  {
    id: 'five_pomodoros',
    title: 'Focused Five',
    description: 'Complete 5 Pomodoro sessions.',
    type: 'pomodoros',
    threshold: 5,
    icon: '',
  },
  {
    id: 'fifty_xp',
    title: 'Level Up I',
    description: 'Earn 50 XP in total.',
    type: 'xp',
    threshold: 50,
    icon: '',
  },
  {
    id: 'hundred_xp',
    title: 'Level Up II',
    description: 'Earn 100 XP in total.',
    type: 'xp',
    threshold: 100,
    icon: '',
  },
  {
    id: 'streak_3',
    title: 'On a Roll',
    description: 'Maintain a 3-day study streak.',
    type: 'streak',
    threshold: 3,
    icon: '',
  },
  {
    id: 'streak_7',
    title: 'Weekly Warrior',
    description: 'Maintain a 7-day study streak.',
    type: 'streak',
    threshold: 7,
    icon: '',
  },
];

// -------------------------------------------------------------
// Helpers
// -------------------------------------------------------------
async function loadEarned() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

async function saveEarned(map) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch (e) {
    console.error('AchievementEngine:saveEarned', e);
  }
}

function notify() {
  subscribers.forEach((cb) => cb());
}

export function subscribe(cb) {
  subscribers.add(cb);
  return () => subscribers.delete(cb);
}

export async function getAllAchievements() {
  const earnedMap = await loadEarned();
  const stats = await getStats();

  const enriched = ACHIEVEMENTS.map((a) => {
    let progressValue = 0;
    switch (a.type) {
      case 'xp':
        progressValue = stats.xp;
        break;
      case 'streak':
        progressValue = stats.streak;
        break;
      case 'pomodoros':
        progressValue = Math.floor(stats.xp / 5); // each pomodoro = 5 xp
        break;
      default:
        progressValue = 0;
    }
    return {
      ...a,
      earned: Boolean(earnedMap[a.id]),
      progress: Math.min(progressValue, a.threshold),
    };
  });
  return enriched;
}

export async function evaluateAndSave() {
  const earnedMap = await loadEarned();
  const stats = await getStats();
  let changed = false;

  ACHIEVEMENTS.forEach((a) => {
    if (earnedMap[a.id]) return; // already earned
    let value = 0;
    switch (a.type) {
      case 'xp':
        value = stats.xp;
        break;
      case 'streak':
        value = stats.streak;
        break;
      case 'pomodoros':
        value = Math.floor(stats.xp / 5);
        break;
      default:
        value = 0;
    }
    if (value >= a.threshold) {
      earnedMap[a.id] = {
        date: Date.now(),
      };
      changed = true;
    }
  });

  if (changed) {
    await saveEarned(earnedMap);
    notify();
  }
  return changed;
}

// Call evaluate automatically after each pomodoro by importing in PomodoroScreen
export async function initAchievementEngine() {
  // initial load to create storage if needed
  await loadEarned();
}
