import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { colors, textStyles, spacing, borderRadius } from '../theme';
import { Button, Input, Badge } from '../components';
import {
  INTENTION_BADGES,
  VALUES,
  LOVE_LANGUAGES,
  PROFILE_QUESTIONS,
  DEAL_BREAKER_OPTIONS,
} from '../constants';

export const ProfileCreationScreen = ({ navigation }) => {
  const [step, setStep] = useState(1);
  const totalSteps = 7;

  // Form state
  const [profile, setProfile] = useState({
    name: '',
    age: '',
    location: '',
    occupation: '',
    education: '',
    lifeVision: '',
    intention: '',
    religion: '',
    kids: '',
    locationFlexibility: '',
    lifestyle: '',
    values: [],
    loveLanguageGive: '',
    loveLanguageReceive: '',
    answers: {},
  });

  const updateProfile = (key, value) => {
    setProfile({ ...profile, [key]: value });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const toggleValue = (value) => {
    const currentValues = profile.values;
    if (currentValues.includes(value)) {
      updateProfile('values', currentValues.filter((v) => v !== value));
    } else if (currentValues.length < 5) {
      updateProfile('values', [...currentValues, value]);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
  };

  const nextStep = () => {
    if (step < totalSteps) {
      setStep(step + 1);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } else {
      // Complete profile creation
      navigation.replace('Main');
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const renderProgressBar = () => (
    <View style={styles.progressContainer}>
      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            { width: `${(step / totalSteps) * 100}%` },
          ]}
        />
      </View>
      <Text style={styles.progressText}>
        Step {step} of {totalSteps}
      </Text>
    </View>
  );

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Let's start with the basics</Text>
      <Input
        label="Name"
        value={profile.name}
        onChangeText={(text) => updateProfile('name', text)}
        placeholder="Your name"
      />
      <Input
        label="Age"
        value={profile.age}
        onChangeText={(text) => updateProfile('age', text)}
        placeholder="25"
        keyboardType="numeric"
      />
      <Input
        label="Location"
        value={profile.location}
        onChangeText={(text) => updateProfile('location', text)}
        placeholder="City, State"
      />
      <Input
        label="Occupation"
        value={profile.occupation}
        onChangeText={(text) => updateProfile('occupation', text)}
        placeholder="What do you do?"
      />
      <Input
        label="Education"
        value={profile.education}
        onChangeText={(text) => updateProfile('education', text)}
        placeholder="Your highest education"
      />
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Your Life Vision</Text>
      <Text style={styles.stepSubtitle}>
        Share your vision for the future
      </Text>
      <Input
        label="In 5 years, I see myself..."
        value={profile.lifeVision}
        onChangeText={(text) => updateProfile('lifeVision', text)}
        placeholder="Describe your vision for the future"
        multiline
        numberOfLines={6}
      />
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Your Intention</Text>
      <Text style={styles.stepSubtitle}>
        Let others know what you're looking for
      </Text>
      <View style={styles.badgeContainer}>
        {INTENTION_BADGES.map((badge) => (
          <TouchableOpacity
            key={badge.id}
            onPress={() => updateProfile('intention', badge.id)}
            style={styles.badgeWrapper}
          >
            <Badge
              label={badge.label}
              color={profile.intention === badge.id ? badge.color : colors.neutral.lightGray}
              size="large"
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderStep4 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Deal-Breakers & Must-Haves</Text>
      <Text style={styles.stepSubtitle}>
        Be honest about what matters most
      </Text>

      <Text style={styles.label}>Religion</Text>
      <View style={styles.optionGrid}>
        {DEAL_BREAKER_OPTIONS.religion.map((option) => (
          <TouchableOpacity
            key={option}
            onPress={() => updateProfile('religion', option)}
            style={[
              styles.optionChip,
              profile.religion === option && styles.optionChipSelected,
            ]}
          >
            <Text
              style={[
                styles.optionText,
                profile.religion === option && styles.optionTextSelected,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Kids</Text>
      <View style={styles.optionGrid}>
        {DEAL_BREAKER_OPTIONS.kids.map((option) => (
          <TouchableOpacity
            key={option}
            onPress={() => updateProfile('kids', option)}
            style={[
              styles.optionChip,
              profile.kids === option && styles.optionChipSelected,
            ]}
          >
            <Text
              style={[
                styles.optionText,
                profile.kids === option && styles.optionTextSelected,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Location Flexibility</Text>
      <View style={styles.optionGrid}>
        {DEAL_BREAKER_OPTIONS.location.map((option) => (
          <TouchableOpacity
            key={option}
            onPress={() => updateProfile('locationFlexibility', option)}
            style={[
              styles.optionChip,
              profile.locationFlexibility === option && styles.optionChipSelected,
            ]}
          >
            <Text
              style={[
                styles.optionText,
                profile.locationFlexibility === option && styles.optionTextSelected,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Lifestyle</Text>
      <View style={styles.optionGrid}>
        {DEAL_BREAKER_OPTIONS.lifestyle.map((option) => (
          <TouchableOpacity
            key={option}
            onPress={() => updateProfile('lifestyle', option)}
            style={[
              styles.optionChip,
              profile.lifestyle === option && styles.optionChipSelected,
            ]}
          >
            <Text
              style={[
                styles.optionText,
                profile.lifestyle === option && styles.optionTextSelected,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderStep5 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Your Core Values</Text>
      <Text style={styles.stepSubtitle}>
        Select your top 5 values ({profile.values.length}/5)
      </Text>
      <View style={styles.optionGrid}>
        {VALUES.map((value) => (
          <TouchableOpacity
            key={value}
            onPress={() => toggleValue(value)}
            style={[
              styles.optionChip,
              profile.values.includes(value) && styles.optionChipSelected,
            ]}
          >
            <Text
              style={[
                styles.optionText,
                profile.values.includes(value) && styles.optionTextSelected,
              ]}
            >
              {value}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderStep6 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Love Languages</Text>
      <Text style={styles.stepSubtitle}>
        How do you give and receive love?
      </Text>

      <Text style={styles.label}>How I Give Love</Text>
      <View style={styles.loveLanguageContainer}>
        {LOVE_LANGUAGES.map((lang) => (
          <TouchableOpacity
            key={lang.id}
            onPress={() => updateProfile('loveLanguageGive', lang.id)}
            style={[
              styles.loveLanguageCard,
              profile.loveLanguageGive === lang.id && styles.loveLanguageCardSelected,
            ]}
          >
            <Text style={styles.loveLanguageIcon}>{lang.icon}</Text>
            <Text
              style={[
                styles.loveLanguageText,
                profile.loveLanguageGive === lang.id && styles.loveLanguageTextSelected,
              ]}
            >
              {lang.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>How I Receive Love</Text>
      <View style={styles.loveLanguageContainer}>
        {LOVE_LANGUAGES.map((lang) => (
          <TouchableOpacity
            key={lang.id}
            onPress={() => updateProfile('loveLanguageReceive', lang.id)}
            style={[
              styles.loveLanguageCard,
              profile.loveLanguageReceive === lang.id && styles.loveLanguageCardSelected,
            ]}
          >
            <Text style={styles.loveLanguageIcon}>{lang.icon}</Text>
            <Text
              style={[
                styles.loveLanguageText,
                profile.loveLanguageReceive === lang.id && styles.loveLanguageTextSelected,
              ]}
            >
              {lang.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderStep7 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>The Real Questions</Text>
      <Text style={styles.stepSubtitle}>
        Share your thoughts on what matters
      </Text>
      {PROFILE_QUESTIONS.map((q) => (
        <Input
          key={q.id}
          label={q.question}
          value={profile.answers[q.id] || ''}
          onChangeText={(text) =>
            updateProfile('answers', { ...profile.answers, [q.id]: text })
          }
          placeholder="Your answer..."
          multiline
          numberOfLines={4}
        />
      ))}
    </View>
  );

  const renderCurrentStep = () => {
    switch (step) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      case 4:
        return renderStep4();
      case 5:
        return renderStep5();
      case 6:
        return renderStep6();
      case 7:
        return renderStep7();
      default:
        return null;
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      {renderProgressBar()}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {renderCurrentStep()}
      </ScrollView>
      <View style={styles.footer}>
        {step > 1 && (
          <Button
            title="Back"
            onPress={prevStep}
            variant="outline"
            size="medium"
            style={styles.backButton}
          />
        )}
        <Button
          title={step === totalSteps ? 'Complete Profile' : 'Continue'}
          onPress={nextStep}
          size="large"
          style={styles.continueButton}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  progressContainer: {
    padding: spacing.xl,
    paddingBottom: spacing.md,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.neutral.lightGray,
    borderRadius: borderRadius.full,
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary.main,
    borderRadius: borderRadius.full,
  },
  progressText: {
    ...textStyles.caption,
    color: colors.text.tertiary,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
  },
  stepContainer: {
    marginBottom: spacing.lg,
  },
  stepTitle: {
    ...textStyles.h3,
    color: colors.primary.dark,
    marginBottom: spacing.sm,
  },
  stepSubtitle: {
    ...textStyles.body,
    color: colors.text.secondary,
    marginBottom: spacing.xl,
  },
  label: {
    ...textStyles.label,
    color: colors.text.secondary,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  badgeContainer: {
    gap: spacing.md,
  },
  badgeWrapper: {
    marginBottom: spacing.md,
  },
  optionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  optionChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.neutral.lightGray,
    backgroundColor: colors.background.card,
  },
  optionChipSelected: {
    backgroundColor: colors.primary.main,
    borderColor: colors.primary.main,
  },
  optionText: {
    ...textStyles.body,
    color: colors.text.secondary,
  },
  optionTextSelected: {
    color: colors.text.light,
    fontFamily: 'Inter_600SemiBold',
  },
  loveLanguageContainer: {
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  loveLanguageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.neutral.lightGray,
    backgroundColor: colors.background.card,
  },
  loveLanguageCardSelected: {
    backgroundColor: colors.primary.light + '20',
    borderColor: colors.primary.main,
    borderWidth: 2,
  },
  loveLanguageIcon: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  loveLanguageText: {
    ...textStyles.body,
    color: colors.text.primary,
    flex: 1,
  },
  loveLanguageTextSelected: {
    fontFamily: 'Inter_600SemiBold',
    color: colors.primary.dark,
  },
  footer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.neutral.lightGray,
    gap: spacing.md,
  },
  backButton: {
    flex: 1,
  },
  continueButton: {
    flex: 2,
  },
});
