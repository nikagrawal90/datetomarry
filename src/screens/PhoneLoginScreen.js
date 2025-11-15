import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { colors, textStyles, spacing, borderRadius } from '../theme';
import { Button, Input } from '../components';

export const PhoneLoginScreen = ({ navigation }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (phoneNumber.length < 10) {
      // Haptic feedback for error
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    // Haptic feedback for success
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('OTPVerification', { phoneNumber });
    }, 1500);
  };

  const formatPhoneNumber = (text) => {
    // Remove all non-digits
    const cleaned = text.replace(/\D/g, '');

    // Format as (XXX) XXX-XXXX
    if (cleaned.length <= 3) {
      return cleaned;
    } else if (cleaned.length <= 6) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;
    } else {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
    }
  };

  const handlePhoneChange = (text) => {
    const formatted = formatPhoneNumber(text);
    setPhoneNumber(formatted);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome to Forever</Text>
          <Text style={styles.subtitle}>
            Enter your phone number to get started. We'll send you a verification code.
          </Text>
        </View>

        <View style={styles.form}>
          <Input
            label="Phone Number"
            value={phoneNumber}
            onChangeText={handlePhoneChange}
            placeholder="(555) 123-4567"
            keyboardType="phone-pad"
            maxLength={14}
          />

          <Text style={styles.privacy}>
            By continuing, you agree to our Terms of Service and Privacy Policy.
            Your data is always protected.
          </Text>
        </View>

        <View style={styles.footer}>
          <Button
            title="Continue"
            onPress={handleContinue}
            loading={loading}
            disabled={phoneNumber.length < 14}
            size="large"
            style={styles.button}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing['4xl'],
  },
  header: {
    marginBottom: spacing['3xl'],
  },
  title: {
    ...textStyles.h2,
    color: colors.primary.dark,
    marginBottom: spacing.md,
  },
  subtitle: {
    ...textStyles.body,
    color: colors.text.secondary,
    lineHeight: 24,
  },
  form: {
    marginBottom: spacing.xl,
  },
  privacy: {
    ...textStyles.caption,
    color: colors.text.tertiary,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
  footer: {
    marginTop: 'auto',
    paddingBottom: spacing['3xl'],
  },
  button: {
    width: '100%',
  },
});
