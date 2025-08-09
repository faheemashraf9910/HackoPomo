import AsyncStorage from '@react-native-async-storage/async-storage';


const STORAGE_KEY = 'hp:gamification';

export async function getStats() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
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
    const todayDateStr = today.toISOString().split('T')[0]; 

    let newStreak = stats.streak;
    if (stats.lastPomodoro) {
      const lastDate = new Date(stats.lastPomodoro.split('T')[0]);
      const diffMs = today.setHours(0, 0, 0, 0) - lastDate.setHours(0, 0, 0, 0);
      const diffDays = diffMs / (1000 * 60 * 60 * 24);
      if (diffDays === 1) {
        newStreak += 1;
      } else if (diffDays > 1) {
        newStreak = 1;
      }
    } else {
      newStreak = 1;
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
