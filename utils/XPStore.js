import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * XPStore
 * ---------------------------------------------------------
 * Lightweight utility for persisting and updating XP and
 * daily streak values. All methods return Promises so they
 * can be awaited by caller components.
 *
 * Stored structure (key: hp:gamification):
 *   {
 *     xp: number,            // total experience points
 *     streak: number,        // consecutive study days
 *     lastPomodoro: string   // ISO date string of last pomodoro completion
 *   }
 */

const STORAGE_KEY = 'hp:gamification';

export async function getStats() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // First time – initialise defaults
      const defaults = { xp: 0, streak: 0, lastPomodoro: null };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
      return defaults;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('XPStore:getStats', err);
    throw err;
  }
}

export async function incrementAfterPomodoro() {
  try {
    const stats = await getStats();
    const today = new Date();
    const todayDateStr = today.toISOString().split('T')[0]; // YYYY-MM-DD

    let newStreak = stats.streak;
    if (stats.lastPomodoro) {
      const lastDate = new Date(stats.lastPomodoro.split('T')[0]);
      const diffMs = today.setHours(0, 0, 0, 0) - lastDate.setHours(0, 0, 0, 0);
      const diffDays = diffMs / (1000 * 60 * 60 * 24);
      if (diffDays === 1) {
        // consecutive day
        newStreak += 1;
      } else if (diffDays > 1) {
        // reset streak
        newStreak = 1;
      }
      // diffDays === 0 means multiple pomodoros on same day – keep streak
    } else {
      newStreak = 1; // first ever pomodoro
    }

    const updated = {
      xp: stats.xp + 5,
      streak: newStreak,
      lastPomodoro: todayDateStr,
    };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('XPStore:incrementAfterPomodoro', err);
    throw err;
  }
}
