import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  SafeAreaView,
  StatusBar,
} from 'react-native';

/**
 * SetupScreen
 * -----------------------------------------------------
 * Collects the learner's personal details and persists
 * them locally (AsyncStorage) so they can be reused for
 * future sessions. This screen should ideally be shown
 * right after the WelcomeScreen.
 *
 * Collected fields:
 *   • Name (string)
 *   • Class / Year (string)
 *   • School / University (string)
 *
 * Once all inputs are valid, the `Continue` button will
 * become active and navigate the user deeper into the
 * application flow. If you're using React Navigation,
 * make sure that a route named `Home` (or similar) exists.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

const APP_PRIMARY = '#3D5AFE';
const APP_BACKGROUND = '#FFFFFF';

export default function SetupScreen({ navigation }) {
  // --------------------------- STATE --------------------------- //
  const [name, setName] = useState('');
  const [classYear, setClassYear] = useState('');
  const [institution, setInstitution] = useState('');
  const [loading, setLoading] = useState(false);

  // --------------------------- HELPERS --------------------------- //
  const isFormValid = () => {
    return name.trim().length > 1 && classYear.trim().length > 0 && institution.trim().length > 1;
  };

  const persistData = async () => {
    try {
      const payload = { name, classYear, institution };
      await AsyncStorage.setItem('hp:user_profile', JSON.stringify(payload));
    } catch (err) {
      console.error('Failed to save profile', err);
      throw err;
    }
  };

  // --------------------------- ACTIONS --------------------------- //
  const handleContinue = async () => {
    if (!isFormValid()) {
      Alert.alert('Incomplete', 'Please fill out all fields to proceed.');
      return;
    }
    setLoading(true);
    try {
      await persistData();
      if (navigation && navigation.replace) {
        navigation.replace('Home');
      }
    } catch (err) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // --------------------------- RENDER --------------------------- //
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={APP_BACKGROUND} />
      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Tell us about yourself</Text>

          <InputField
            label="Name"
            placeholder="e.g. Alice Johnson"
            value={name}
            onChangeText={setName}
          />

          <InputField
            label="Class / Year"
            placeholder="e.g. 10th Grade or Freshman"
            value={classYear}
            onChangeText={setClassYear}
          />

          <InputField
            label="School / University"
            placeholder="e.g. Springfield High School"
            value={institution}
            onChangeText={setInstitution}
          />

          <TouchableOpacity
            style={[styles.primaryButton, { opacity: isFormValid() && !loading ? 1 : 0.5 }]}
            onPress={handleContinue}
            activeOpacity={0.8}
            disabled={!isFormValid() || loading}
          >
            <Text style={styles.primaryButtonText}>{loading ? 'Saving...' : 'Continue'}</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/**
 * InputField
 * -----------------------------------------------------
 * Reusable controlled input field with a label.
 */
function InputField({ label, ...textInputProps }) {
  return (
    <View style={styles.inputFieldContainer}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={styles.textInput}
        placeholderTextColor="#999"
        {...textInputProps}
      />
    </View>
  );
}

// --------------------------- STYLES --------------------------- //
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: APP_BACKGROUND,
  },
  flexOne: { flex: 1 },
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 24,
    textAlign: 'center',
  },
  inputFieldContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    color: '#555',
    marginBottom: 6,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111',
  },
  primaryButton: {
    marginTop: 10,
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
});
