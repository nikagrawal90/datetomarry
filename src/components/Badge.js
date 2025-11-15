import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, textStyles, spacing, borderRadius } from '../theme';

export const Badge = ({ label, color, size = 'medium', style }) => {
  const badgeStyle = [
    styles.badge,
    size === 'small' && styles.badgeSmall,
    size === 'large' && styles.badgeLarge,
    color && { backgroundColor: color },
    style,
  ];

  const textStyle = [
    styles.badgeText,
    size === 'small' && styles.badgeTextSmall,
  ];

  return (
    <View style={badgeStyle}>
      <Text style={textStyle}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    backgroundColor: colors.primary.main,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  badgeSmall: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  badgeLarge: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  badgeText: {
    ...textStyles.buttonSmall,
    color: colors.text.light,
  },
  badgeTextSmall: {
    ...textStyles.caption,
    fontFamily: 'Inter_600SemiBold',
  },
});
