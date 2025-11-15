import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { colors, textStyles, spacing, borderRadius, shadows } from '../theme';
import { Badge, Button } from '../components';

export const ProfileScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://picsum.photos/400/400?random=user' }}
          style={styles.profilePhoto}
        />
        <View style={styles.headerInfo}>
          <Text style={styles.name}>Alex, 29</Text>
          <Text style={styles.location}>San Francisco, CA</Text>
          <Text style={styles.occupation}>Software Engineer</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>My Intention</Text>
        <Badge
          label="Ready when right person comes"
          color={colors.accent.sage}
          size="medium"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.bodyText}>
          Looking to build something real and lasting. I value authenticity,
          deep conversations, and finding joy in both adventure and quiet moments
          at home.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Core Values</Text>
        <View style={styles.valuesContainer}>
          {['Family', 'Personal Growth', 'Adventure', 'Health & Fitness', 'Creativity'].map(
            (value) => (
              <Badge
                key={value}
                label={value}
                color={colors.accent.dustyBlue}
                size="small"
              />
            )
          )}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Deal Breakers</Text>
        <View style={styles.dealBreakerRow}>
          <Text style={styles.dealBreakerLabel}>Kids:</Text>
          <Text style={styles.dealBreakerValue}>Want someday</Text>
        </View>
        <View style={styles.dealBreakerRow}>
          <Text style={styles.dealBreakerLabel}>Religion:</Text>
          <Text style={styles.dealBreakerValue}>Spiritual</Text>
        </View>
        <View style={styles.dealBreakerRow}>
          <Text style={styles.dealBreakerLabel}>Location:</Text>
          <Text style={styles.dealBreakerValue}>Open to relocating</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Button
          title="Edit Profile"
          variant="outline"
          size="large"
          onPress={() => {}}
        />
      </View>

      <View style={styles.section}>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuItemText}>Settings</Text>
          <Text style={styles.menuItemArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuItemText}>Safety & Privacy</Text>
          <Text style={styles.menuItemArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuItemText}>Help & Support</Text>
          <Text style={styles.menuItemArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={[styles.menuItemText, styles.menuItemDanger]}>
            Logout
          </Text>
        </TouchableOpacity>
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
    paddingBottom: spacing['3xl'],
  },
  header: {
    alignItems: 'center',
    paddingTop: spacing['3xl'],
    paddingBottom: spacing.xl,
    backgroundColor: colors.background.secondary,
  },
  profilePhoto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: spacing.md,
    borderWidth: 4,
    borderColor: colors.primary.light,
  },
  headerInfo: {
    alignItems: 'center',
  },
  name: {
    ...textStyles.h3,
    color: colors.primary.dark,
    marginBottom: spacing.xs,
  },
  location: {
    ...textStyles.body,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  occupation: {
    ...textStyles.body,
    color: colors.text.secondary,
  },
  section: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
  },
  sectionTitle: {
    ...textStyles.h5,
    color: colors.primary.dark,
    marginBottom: spacing.md,
  },
  bodyText: {
    ...textStyles.body,
    color: colors.text.primary,
    lineHeight: 24,
  },
  valuesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  dealBreakerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral.lightGray,
  },
  dealBreakerLabel: {
    ...textStyles.body,
    color: colors.text.secondary,
  },
  dealBreakerValue: {
    ...textStyles.body,
    fontFamily: 'Inter_600SemiBold',
    color: colors.text.primary,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral.lightGray,
  },
  menuItemText: {
    ...textStyles.body,
    color: colors.text.primary,
  },
  menuItemArrow: {
    ...textStyles.h4,
    color: colors.text.tertiary,
  },
  menuItemDanger: {
    color: colors.error,
  },
});
