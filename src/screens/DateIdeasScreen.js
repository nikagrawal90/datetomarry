import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { colors, textStyles, spacing, borderRadius, shadows } from '../theme';
import { DATE_IDEAS } from '../constants';

export const DateIdeasScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Meaningful Date Ideas</Text>
        <Text style={styles.subtitle}>
          Thoughtfully curated ideas for authentic connections
        </Text>
      </View>

      {DATE_IDEAS.map((category, index) => (
        <View key={index} style={styles.categoryContainer}>
          <Text style={styles.categoryTitle}>{category.category}</Text>
          <View style={styles.ideasGrid}>
            {category.ideas.map((idea, ideaIndex) => (
              <TouchableOpacity
                key={ideaIndex}
                style={styles.ideaCard}
                activeOpacity={0.8}
              >
                <Text style={styles.ideaText}>{idea}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}

      <View style={styles.tipContainer}>
        <Text style={styles.tipTitle}>💡 First Date Tips</Text>
        <Text style={styles.tipText}>
          • Choose activities that allow for conversation{'\n'}
          • Meet in a public place{'\n'}
          • Keep it to 1-2 hours for first meeting{'\n'}
          • Be yourself and ask thoughtful questions{'\n'}
          • Follow up within 24 hours if interested
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  content: {
    padding: spacing.xl,
  },
  header: {
    marginBottom: spacing.xl,
  },
  title: {
    ...textStyles.h2,
    color: colors.primary.dark,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...textStyles.body,
    color: colors.text.secondary,
  },
  categoryContainer: {
    marginBottom: spacing.xl,
  },
  categoryTitle: {
    ...textStyles.h4,
    color: colors.primary.main,
    marginBottom: spacing.md,
  },
  ideasGrid: {
    gap: spacing.md,
  },
  ideaCard: {
    backgroundColor: colors.background.card,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    ...shadows.sm,
    borderLeftWidth: 4,
    borderLeftColor: colors.accent.sage,
  },
  ideaText: {
    ...textStyles.body,
    color: colors.text.primary,
  },
  tipContainer: {
    backgroundColor: colors.accent.dustyBlue + '20',
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    marginTop: spacing.lg,
  },
  tipTitle: {
    ...textStyles.h5,
    color: colors.primary.dark,
    marginBottom: spacing.md,
  },
  tipText: {
    ...textStyles.body,
    color: colors.text.primary,
    lineHeight: 24,
  },
});
