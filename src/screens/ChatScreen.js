import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { colors, textStyles, spacing, borderRadius, shadows } from '../theme';
import { CONVERSATION_STARTERS } from '../constants';

const SAMPLE_MESSAGES = [
  {
    id: 1,
    text: "Hi! I loved reading your profile. Your vision for the future really resonated with me!",
    sender: 'them',
    timestamp: new Date(Date.now() - 3600000),
  },
];

export const ChatScreen = ({ navigation, route }) => {
  const { profile } = route.params;
  const [messages, setMessages] = useState(SAMPLE_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [showStarters, setShowStarters] = useState(true);
  const flatListRef = useRef(null);

  useEffect(() => {
    // Show conversation milestone after 10 messages
    if (messages.length === 10) {
      setMessages([
        ...messages,
        {
          id: 'milestone-10',
          type: 'milestone',
          text: 'You two are really connecting! Ready to take this to a call?',
          timestamp: new Date(),
        },
      ]);
    }
  }, [messages.length]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    const newMessage = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'me',
      timestamp: new Date(),
    };

    setMessages([...messages, newMessage]);
    setInputText('');
    setShowStarters(false);

    // Simulate response
    setTimeout(() => {
      const response = {
        id: (Date.now() + 1).toString(),
        text: "That's a great question! Let me tell you...",
        sender: 'them',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, response]);
    }, 2000);
  };

  const handleStarterPress = (starter) => {
    setInputText(starter);
    setShowStarters(false);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const renderMessage = ({ item }) => {
    if (item.type === 'milestone') {
      return (
        <View style={styles.milestoneContainer}>
          <Text style={styles.milestoneText}>{item.text}</Text>
          <TouchableOpacity style={styles.milestoneButton}>
            <Text style={styles.milestoneButtonText}>Schedule a Call</Text>
          </TouchableOpacity>
        </View>
      );
    }

    const isMe = item.sender === 'me';

    return (
      <View
        style={[
          styles.messageContainer,
          isMe ? styles.messageContainerMe : styles.messageContainerThem,
        ]}
      >
        {!isMe && (
          <Image
            source={{ uri: profile.photos[0] }}
            style={styles.avatar}
          />
        )}
        <View
          style={[
            styles.messageBubble,
            isMe ? styles.messageBubbleMe : styles.messageBubbleThem,
          ]}
        >
          <Text
            style={[
              styles.messageText,
              isMe ? styles.messageTextMe : styles.messageTextThem,
            ]}
          >
            {item.text}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
      keyboardVerticalOffset={90}
    >
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Image
            source={{ uri: profile.photos[0] }}
            style={styles.headerAvatar}
          />
          <View>
            <Text style={styles.headerName}>{profile.name}</Text>
            <Text style={styles.headerStatus}>Online</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.menuButton}>
          <Text style={styles.menuButtonText}>⋮</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.messagesList}
        onContentSizeChange={() =>
          flatListRef.current?.scrollToEnd({ animated: true })
        }
      />

      {showStarters && messages.length <= 3 && (
        <View style={styles.startersContainer}>
          <Text style={styles.startersTitle}>Conversation Starters</Text>
          <FlatList
            horizontal
            data={CONVERSATION_STARTERS.slice(0, 3)}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.starterCard}
                onPress={() => handleStarterPress(item)}
              >
                <Text style={styles.starterText}>{item}</Text>
              </TouchableOpacity>
            )}
            keyExtractor={(item, index) => index.toString()}
            showsHorizontalScrollIndicator={false}
          />
        </View>
      )}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type a message..."
          placeholderTextColor={colors.neutral.gray}
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          style={[
            styles.sendButton,
            !inputText.trim() && styles.sendButtonDisabled,
          ]}
          onPress={handleSend}
          disabled={!inputText.trim()}
        >
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    paddingTop: spacing['3xl'],
    backgroundColor: colors.background.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral.lightGray,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 28,
    color: colors.primary.main,
  },
  headerContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: spacing.sm,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: spacing.sm,
  },
  headerName: {
    ...textStyles.button,
    color: colors.text.primary,
  },
  headerStatus: {
    ...textStyles.caption,
    color: colors.accent.sage,
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuButtonText: {
    fontSize: 24,
    color: colors.text.secondary,
  },
  messagesList: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    alignItems: 'flex-end',
  },
  messageContainerMe: {
    justifyContent: 'flex-end',
  },
  messageContainerThem: {
    justifyContent: 'flex-start',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: spacing.sm,
  },
  messageBubble: {
    maxWidth: '70%',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
  },
  messageBubbleMe: {
    backgroundColor: colors.primary.main,
    borderBottomRightRadius: 4,
  },
  messageBubbleThem: {
    backgroundColor: colors.background.card,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    ...textStyles.body,
  },
  messageTextMe: {
    color: colors.text.light,
  },
  messageTextThem: {
    color: colors.text.primary,
  },
  milestoneContainer: {
    alignItems: 'center',
    marginVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  milestoneText: {
    ...textStyles.body,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  milestoneButton: {
    backgroundColor: colors.accent.dustyBlue,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
  },
  milestoneButtonText: {
    ...textStyles.button,
    color: colors.text.light,
    fontSize: 14,
  },
  startersContainer: {
    paddingVertical: spacing.md,
    paddingLeft: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.neutral.lightGray,
  },
  startersTitle: {
    ...textStyles.label,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
    paddingLeft: spacing.sm,
  },
  starterCard: {
    backgroundColor: colors.accent.sage + '20',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    marginRight: spacing.sm,
    maxWidth: 200,
  },
  starterText: {
    ...textStyles.bodySmall,
    color: colors.text.primary,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.neutral.lightGray,
    backgroundColor: colors.background.card,
  },
  input: {
    flex: 1,
    ...textStyles.body,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: colors.primary.main,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: colors.neutral.lightGray,
  },
  sendButtonText: {
    ...textStyles.button,
    color: colors.text.light,
    fontSize: 14,
  },
});
