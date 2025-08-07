import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';

/**
 * WelcomeScreen
 * ---------------------------------------------
 * A friendly landing page for HackoPomo. It introduces
 * users to the Pomodoro-inspired study flow, displays the
 * application logo, and offers a single call-to-action that
 * takes the user to the SetupScreen where we will collect
 * their personal details.
 *
 * The component expects a `navigation` prop from React
 * Navigation. If you have not wired up navigation yet, you
 * can still render this component directly for standalone
 * testing.
 *
 * Design goals:
 *   • Clean, distraction-free UI with a vibrant accent colour
 *   • Large hero section explaining the purpose
 *   • Reusable `PrimaryButton` sub-component for consistency
 */

const APP_PRIMARY = '#3D5AFE';
const APP_BACKGROUND = '#FFFFFF';

export default function WelcomeScreen({ navigation }) {
  const handleGetStarted = () => {
    if (navigation && typeof navigation.navigate === 'function') {
      navigation.navigate('Setup');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={APP_BACKGROUND} />
      <View style={styles.container}>
        {/* Logo Section */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/icon.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.appTitle}>HackoPomo</Text>
        </View>

        {/* Tagline */}
        <View style={styles.taglineContainer}>
          <Text style={styles.taglineText}>
            Study smarter, earn XP, and keep your streak alive!
          </Text>
        </View>

        {/* Get Started Button */}
        <PrimaryButton onPress={handleGetStarted} label="Get Started" />

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© {new Date().getFullYear()} HackoPomo</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

/**
 * PrimaryButton
 * ---------------------------------------------
 * Small helper component to maintain consistent button styling.
 */
function PrimaryButton({ onPress, label }) {
  return (
    <TouchableOpacity style={styles.primaryButton} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.primaryButtonText}>{label}</Text>
    </TouchableOpacity>
  );
}

// --------------------------- STYLES --------------------------- //
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: APP_BACKGROUND,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoContainer: {
    marginTop: 40,
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 12,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: APP_PRIMARY,
  },
  taglineContainer: {
    marginTop: 20,
    marginBottom: 40,
    paddingHorizontal: 8,
  },
  taglineText: {
    fontSize: 18,
    textAlign: 'center',
    color: '#333',
    lineHeight: 26,
  },
  primaryButton: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: APP_PRIMARY,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  primaryButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  footer: {
    marginBottom: 16,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
  },
});
