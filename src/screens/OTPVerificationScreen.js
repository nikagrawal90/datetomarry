import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Animated,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { colors, textStyles, spacing, borderRadius } from '../theme';
import { Button } from '../components';

export const OTPVerificationScreen = ({ navigation, route }) => {
  const { phoneNumber } = route.params;
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const inputRefs = useRef([]);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Focus first input on mount
    inputRefs.current[0]?.focus();

    // Start timer
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Pulse animation for inputs
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.02,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const handleOTPChange = (value, index) => {
    // Only allow numbers
    if (value && !/^\d+$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    // Auto-submit when all fields are filled
    if (index === 5 && value) {
      handleVerify([...newOtp.slice(0, 5), value]);
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (otpToVerify = otp) => {
    const otpString = otpToVerify.join('');
    if (otpString.length !== 6) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      navigation.replace('ProfileCreation');
    }, 1500);
  };

  const handleResend = () => {
    if (timer > 0) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setTimer(60);
    // Simulate resend
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Verify Your Number</Text>
          <Text style={styles.subtitle}>
            We sent a code to {phoneNumber}
          </Text>
        </View>

        <Animated.View
          style={[styles.otpContainer, { transform: [{ scale: pulseAnim }] }]}
        >
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputRefs.current[index] = ref)}
              style={[styles.otpInput, digit && styles.otpInputFilled]}
              value={digit}
              onChangeText={(value) => handleOTPChange(value, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
            />
          ))}
        </Animated.View>

        <View style={styles.resendContainer}>
          {timer > 0 ? (
            <Text style={styles.timerText}>Resend code in {timer}s</Text>
          ) : (
            <TouchableOpacity onPress={handleResend}>
              <Text style={styles.resendText}>Resend Code</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.footer}>
          <Button
            title="Verify"
            onPress={() => handleVerify()}
            loading={loading}
            disabled={otp.join('').length !== 6}
            size="large"
            style={styles.button}
          />

          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.changeNumber}
          >
            <Text style={styles.changeNumberText}>Change phone number</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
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
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  otpInput: {
    width: 50,
    height: 56,
    borderWidth: 1.5,
    borderColor: colors.neutral.lightGray,
    borderRadius: borderRadius.md,
    ...textStyles.h3,
    textAlign: 'center',
    color: colors.text.primary,
    backgroundColor: colors.background.card,
  },
  otpInputFilled: {
    borderColor: colors.primary.main,
    backgroundColor: colors.primary.light + '10',
  },
  resendContainer: {
    alignItems: 'center',
    marginBottom: spacing['2xl'],
  },
  timerText: {
    ...textStyles.body,
    color: colors.text.tertiary,
  },
  resendText: {
    ...textStyles.button,
    color: colors.primary.main,
  },
  footer: {
    marginTop: 'auto',
    paddingBottom: spacing['3xl'],
  },
  button: {
    width: '100%',
    marginBottom: spacing.md,
  },
  changeNumber: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  changeNumberText: {
    ...textStyles.body,
    color: colors.text.secondary,
  },
});
