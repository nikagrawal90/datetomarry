import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { colors, textStyles, spacing, borderRadius } from '../theme';
import { Button } from '../components';

const { width, height } = Dimensions.get('window');

export const MatchScreen = ({ navigation, route }) => {
  const { profile } = route.params;

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const heartAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Animated hearts
    Animated.loop(
      Animated.sequence([
        Animated.timing(heartAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(heartAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const handleSendMessage = () => {
    navigation.navigate('Chat', { profile });
  };

  const handleKeepSwiping = () => {
    navigation.goBack();
  };

  const heartScale = heartAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 1.2, 1],
  });

  const heartOpacity = heartAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.5, 1, 0.5],
  });

  return (
    <LinearGradient
      colors={[colors.primary.light, colors.primary.main]}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View style={styles.heartContainer}>
          {[...Array(3)].map((_, index) => (
            <Animated.Text
              key={index}
              style={[
                styles.heart,
                {
                  transform: [{ scale: heartScale }],
                  opacity: heartOpacity,
                  left: width / 2 - 40 + index * 30,
                  top: height / 4 - index * 20,
                },
              ]}
            >
              ♥
            </Animated.Text>
          ))}
        </View>

        <Text style={styles.matchText}>It's a Match!</Text>
        <Text style={styles.subtitle}>
          You and {profile.name} liked each other
        </Text>

        <View style={styles.profilesContainer}>
          <View style={styles.profileImageWrapper}>
            <Image
              source={{ uri: profile.photos[0] }}
              style={styles.profileImage}
            />
          </View>
          <View style={styles.heartIconWrapper}>
            <Text style={styles.heartIcon}>♥</Text>
          </View>
          <View style={styles.profileImageWrapper}>
            <Image
              source={{ uri: 'https://picsum.photos/200/200?random=user' }}
              style={styles.profileImage}
            />
          </View>
        </View>

        <Text style={styles.encouragement}>
          Start a meaningful conversation!
        </Text>
      </Animated.View>

      <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
        <Button
          title="Send a Message"
          onPress={handleSendMessage}
          variant="secondary"
          size="large"
          style={styles.button}
        />
        <Button
          title="Keep Swiping"
          onPress={handleKeepSwiping}
          variant="ghost"
          size="medium"
          textStyle={styles.ghostButtonText}
        />
      </Animated.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  heartContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  heart: {
    position: 'absolute',
    fontSize: 60,
    color: colors.secondary.cream,
  },
  matchText: {
    ...textStyles.h1,
    color: colors.text.light,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    ...textStyles.bodyLarge,
    color: colors.secondary.cream,
    textAlign: 'center',
    marginBottom: spacing['3xl'],
  },
  profilesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  profileImageWrapper: {
    borderRadius: borderRadius.full,
    overflow: 'hidden',
    borderWidth: 4,
    borderColor: colors.secondary.cream,
  },
  profileImage: {
    width: 120,
    height: 120,
  },
  heartIconWrapper: {
    marginHorizontal: spacing.lg,
  },
  heartIcon: {
    fontSize: 48,
    color: colors.secondary.cream,
  },
  encouragement: {
    ...textStyles.body,
    color: colors.secondary.cream,
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing['3xl'],
  },
  button: {
    width: '100%',
    marginBottom: spacing.md,
  },
  ghostButtonText: {
    color: colors.secondary.cream,
  },
});
