import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
  Animated,
  PanResponder,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { colors, textStyles, spacing, borderRadius, shadows } from '../theme';
import { Badge } from '../components';
import { INTENTION_BADGES } from '../constants';

const { width, height } = Dimensions.get('window');
const CARD_WIDTH = width - spacing.xl * 2;
const CARD_HEIGHT = height * 0.7;

// Sample profiles data
const SAMPLE_PROFILES = [
  {
    id: 1,
    name: 'Sarah',
    age: 28,
    distance: '5 miles away',
    occupation: 'Product Designer',
    intention: 'engaged-1y',
    photos: ['https://picsum.photos/400/600?random=1'],
    bio: 'Looking for someone to build a beautiful life with. Love hiking, cooking, and deep conversations.',
    values: ['Family', 'Adventure', 'Personal Growth'],
  },
  {
    id: 2,
    name: 'Emily',
    age: 26,
    distance: '8 miles away',
    occupation: 'Teacher',
    intention: 'ready',
    photos: ['https://picsum.photos/400/600?random=2'],
    bio: 'Believer in genuine connections and Sunday morning coffee dates.',
    values: ['Spirituality', 'Community', 'Creativity'],
  },
  {
    id: 3,
    name: 'Jessica',
    age: 30,
    distance: '3 miles away',
    occupation: 'Marketing Manager',
    intention: 'exploring',
    photos: ['https://picsum.photos/400/600?random=3'],
    bio: 'Ready for the real thing. Love travel, fitness, and trying new restaurants.',
    values: ['Health & Fitness', 'Travel', 'Career Ambition'],
  },
];

export const DiscoveryScreen = ({ navigation }) => {
  const [profiles, setProfiles] = useState(SAMPLE_PROFILES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showProfile, setShowProfile] = useState(false);

  const swipe = useRef(new Animated.ValueXY()).current;
  const tiltSign = useRef(new Animated.Value(1)).current;

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, { dx, dy, y0 }) => {
      swipe.setValue({ x: dx, y: dy });
      tiltSign.setValue(y0 > CARD_HEIGHT / 2 ? 1 : -1);
    },
    onPanResponderRelease: (_, { dx, dy }) => {
      const direction = Math.sign(dx);
      const isActionActive = Math.abs(dx) > 150;

      if (isActionActive) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

        Animated.timing(swipe, {
          duration: 200,
          toValue: {
            x: direction * 500,
            y: dy,
          },
          useNativeDriver: true,
        }).start(() => {
          if (direction > 0) {
            handleLike();
          } else {
            handlePass();
          }
          swipe.setValue({ x: 0, y: 0 });
        });
      } else {
        Animated.spring(swipe, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: true,
          friction: 5,
        }).start();
      }
    },
  });

  const handleLike = () => {
    setCurrentIndex((prevIndex) => prevIndex + 1);
    // Could trigger match animation here
    if (Math.random() > 0.7) {
      // 30% chance of match for demo
      setTimeout(() => {
        navigation.navigate('Match', { profile: profiles[currentIndex] });
      }, 300);
    }
  };

  const handlePass = () => {
    setCurrentIndex((prevIndex) => prevIndex + 1);
  };

  const handleSuperLike = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    // Handle super like
    setCurrentIndex((prevIndex) => prevIndex + 1);
  };

  if (currentIndex >= profiles.length) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>You're all caught up!</Text>
        <Text style={styles.emptyText}>
          Check back soon for more meaningful connections
        </Text>
      </View>
    );
  }

  const currentProfile = profiles[currentIndex];
  const intentionBadge = INTENTION_BADGES.find((b) => b.id === currentProfile.intention);

  const rotate = Animated.multiply(swipe.x, tiltSign).interpolate({
    inputRange: [-100, 0, 100],
    outputRange: ['8deg', '0deg', '-8deg'],
  });

  const likeOpacity = swipe.x.interpolate({
    inputRange: [10, 100],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const nopeOpacity = swipe.x.interpolate({
    inputRange: [-100, -10],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const animatedCardStyle = {
    transform: [...swipe.getTranslateTransform(), { rotate }],
  };

  const renderCard = (profile, index) => {
    const isTop = index === currentIndex;

    return (
      <Animated.View
        key={profile.id}
        style={[
          styles.card,
          isTop && animatedCardStyle,
          { zIndex: profiles.length - index },
        ]}
        {...(isTop && panResponder.panHandlers)}
      >
        <Image
          source={{ uri: profile.photos[0] }}
          style={styles.cardImage}
          resizeMode="cover"
        />

        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={styles.gradient}
        >
          <View style={styles.cardInfo}>
            {intentionBadge && (
              <Badge
                label={intentionBadge.label}
                color={intentionBadge.color}
                size="small"
                style={styles.intentionBadge}
              />
            )}

            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardName}>
                  {profile.name}, {profile.age}
                </Text>
                <Text style={styles.cardOccupation}>{profile.occupation}</Text>
                <Text style={styles.cardDistance}>{profile.distance}</Text>
              </View>

              <TouchableOpacity
                onPress={() => setShowProfile(!showProfile)}
                style={styles.infoButton}
              >
                <Text style={styles.infoButtonText}>ⓘ</Text>
              </TouchableOpacity>
            </View>

            {showProfile && (
              <View style={styles.profileDetails}>
                <Text style={styles.bio}>{profile.bio}</Text>
                <View style={styles.valuesContainer}>
                  {profile.values.map((value) => (
                    <Badge
                      key={value}
                      label={value}
                      color={colors.accent.dustyBlue}
                      size="small"
                    />
                  ))}
                </View>
              </View>
            )}
          </View>
        </LinearGradient>

        {isTop && (
          <>
            <Animated.View style={[styles.likeLabel, { opacity: likeOpacity }]}>
              <Text style={styles.likeLabelText}>LIKE</Text>
            </Animated.View>
            <Animated.View style={[styles.nopeLabel, { opacity: nopeOpacity }]}>
              <Text style={styles.nopeLabelText}>PASS</Text>
            </Animated.View>
          </>
        )}
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Discover</Text>
      </View>

      <View style={styles.cardsContainer}>
        {profiles
          .slice(currentIndex, currentIndex + 2)
          .reverse()
          .map((profile, index) =>
            renderCard(profile, currentIndex + (1 - index))
          )}
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={[styles.actionButton, styles.passButton]}
          onPress={handlePass}
        >
          <Text style={styles.actionIcon}>✕</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.superLikeButton]}
          onPress={handleSuperLike}
        >
          <Text style={styles.actionIcon}>⭐</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.likeButton]}
          onPress={handleLike}
        >
          <Text style={styles.actionIcon}>♥</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  header: {
    paddingTop: spacing['3xl'],
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
  },
  headerTitle: {
    ...textStyles.h3,
    color: colors.primary.dark,
  },
  cardsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    position: 'absolute',
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    ...shadows.xl,
    backgroundColor: colors.background.card,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    justifyContent: 'flex-end',
  },
  cardInfo: {
    padding: spacing.lg,
  },
  intentionBadge: {
    marginBottom: spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardName: {
    ...textStyles.h3,
    color: colors.text.light,
  },
  cardOccupation: {
    ...textStyles.body,
    color: colors.secondary.cream,
    marginTop: spacing.xs,
  },
  cardDistance: {
    ...textStyles.bodySmall,
    color: colors.secondary.cream,
    marginTop: spacing.xs,
  },
  infoButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoButtonText: {
    fontSize: 20,
    color: colors.text.light,
  },
  profileDetails: {
    marginTop: spacing.md,
  },
  bio: {
    ...textStyles.body,
    color: colors.secondary.cream,
    marginBottom: spacing.md,
  },
  valuesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  likeLabel: {
    position: 'absolute',
    top: 50,
    right: 30,
    borderWidth: 4,
    borderColor: colors.success,
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    transform: [{ rotate: '20deg' }],
  },
  likeLabelText: {
    ...textStyles.h3,
    color: colors.success,
    fontFamily: 'Inter_700Bold',
  },
  nopeLabel: {
    position: 'absolute',
    top: 50,
    left: 30,
    borderWidth: 4,
    borderColor: colors.error,
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    transform: [{ rotate: '-20deg' }],
  },
  nopeLabelText: {
    ...textStyles.h3,
    color: colors.error,
    fontFamily: 'Inter_700Bold',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xl,
    gap: spacing.lg,
  },
  actionButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.md,
  },
  passButton: {
    backgroundColor: colors.background.card,
    borderWidth: 2,
    borderColor: colors.error,
  },
  superLikeButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.background.card,
    borderWidth: 2,
    borderColor: colors.accent.dustyBlue,
  },
  likeButton: {
    backgroundColor: colors.primary.main,
  },
  actionIcon: {
    fontSize: 32,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: colors.background.secondary,
  },
  emptyTitle: {
    ...textStyles.h2,
    color: colors.primary.dark,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  emptyText: {
    ...textStyles.body,
    color: colors.text.secondary,
    textAlign: 'center',
  },
});
