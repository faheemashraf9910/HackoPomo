import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Inner screens
import PomodoroScreen from './PomodoroScreen';
import TodoScreen from './TodoScreen';
import StatsScreen from './StatsScreen';
import AchievementsScreen from './AchievementsScreen';
import SettingsScreen from './SettingsScreen';
import AboutScreen from './AboutScreen';

const Tab = createBottomTabNavigator();

export default function HomeScreen() {
  return (
    <Tab.Navigator
      initialRouteName="Pomodoro"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#3D5AFE',
        tabBarStyle: { paddingVertical: 6, height: 60 },
        tabBarIcon: ({ color, size }) => {
          let iconName;
          switch (route.name) {
            case 'Pomodoro':
              iconName = 'timer-outline';
              break;
            case 'Todo':
              iconName = 'checkmark-done-outline';
              break;
            case 'Achievements':
              iconName = 'ribbon-outline';
              break;
            case 'Stats':
              iconName = 'stats-chart-outline';
              break;
            case 'Settings':
              iconName = 'settings-outline';
              break;
            case 'About':
              iconName = 'information-circle-outline';
              break;
            default:
              iconName = 'ellipse';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Pomodoro" component={PomodoroScreen} />
      <Tab.Screen name="Todo" component={TodoScreen} />
      <Tab.Screen name="Achievements" component={AchievementsScreen} />
      <Tab.Screen name="Stats" component={StatsScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
      <Tab.Screen name="About" component={AboutScreen} />
    </Tab.Navigator>
  );
}
