import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { colors, textStyles, spacing, borderRadius, shadows } from '../theme';

const SAMPLE_MATCHES = [
  {
    id: 1,
    name: 'Sarah',
    age: 28,
    photo: 'https://picsum.photos/200/200?random=1',
    lastMessage: 'That sounds amazing! I'd love to...',
    timestamp: '2m ago',
    unread: true,
  },
  {
    id: 2,
    name: 'Emily',
    age: 26,
    photo: 'https://picsum.photos/200/200?random=2',
    lastMessage: 'Hey! Thanks for the match 😊',
    timestamp: '1h ago',
    unread: false,
  },
  {
    id: 3,
    name: 'Jessica',
    age: 30,
    photo: 'https://picsum.photos/200/200?random=3',
    lastMessage: 'I love hiking too! Have you been to...',
    timestamp: '3h ago',
    unread: false,
  },
];

export const MatchesScreen = ({ navigation }) => {
  const renderMatch = ({ item }) => (
    <TouchableOpacity
      style={styles.matchCard}
      onPress={() =>
        navigation.navigate('Chat', {
          profile: {
            name: item.name,
            age: item.age,
            photos: [item.photo],
          },
        })
      }
      activeOpacity={0.7}
    >
      <View style={styles.matchContent}>
        <Image source={{ uri: item.photo }} style={styles.matchPhoto} />
        {item.unread && <View style={styles.unreadBadge} />}

        <View style={styles.matchInfo}>
          <View style={styles.matchHeader}>
            <Text style={styles.matchName}>
              {item.name}, {item.age}
            </Text>
            <Text style={styles.timestamp}>{item.timestamp}</Text>
          </View>
          <Text
            style={[
              styles.lastMessage,
              item.unread && styles.lastMessageUnread,
            ]}
            numberOfLines={1}
          >
            {item.lastMessage}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Matches</Text>
        <Text style={styles.subtitle}>
          {SAMPLE_MATCHES.length} meaningful connections
        </Text>
      </View>

      <FlatList
        data={SAMPLE_MATCHES}
        renderItem={renderMatch}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    paddingTop: spacing['3xl'],
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
  },
  title: {
    ...textStyles.h3,
    color: colors.primary.dark,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...textStyles.body,
    color: colors.text.secondary,
  },
  list: {
    paddingHorizontal: spacing.xl,
  },
  matchCard: {
    paddingVertical: spacing.md,
  },
  matchContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  matchPhoto: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: spacing.md,
  },
  unreadBadge: {
    position: 'absolute',
    top: 0,
    left: 50,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary.main,
    borderWidth: 2,
    borderColor: colors.background.primary,
  },
  matchInfo: {
    flex: 1,
  },
  matchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  matchName: {
    ...textStyles.button,
    color: colors.text.primary,
  },
  timestamp: {
    ...textStyles.caption,
    color: colors.text.tertiary,
  },
  lastMessage: {
    ...textStyles.body,
    color: colors.text.secondary,
  },
  lastMessageUnread: {
    fontFamily: 'Inter_600SemiBold',
    color: colors.text.primary,
  },
  separator: {
    height: 1,
    backgroundColor: colors.neutral.lightGray,
    marginVertical: spacing.xs,
  },
});
