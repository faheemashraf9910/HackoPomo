import React from 'react';
import { View, Text, StyleSheet, Linking } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>HackoPomo</Text>
      <Text style={styles.subtitle}>v1.0.0</Text>
      <Text style={styles.paragraph}>
        HackoPomo is an open-source Pomodoro study companion. Earn XP, maintain streaks,
        and stay productive!
        This project is Developed By Faheem Ashraf for a Event, Gemini Conducted By Hack Club.
      </Text>
    
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  paragraph: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
    lineHeight: 22,
  },
  link: {
    fontSize: 16,
    color: '#3D5AFE',
    textDecorationLine: 'underline',
  },
});
