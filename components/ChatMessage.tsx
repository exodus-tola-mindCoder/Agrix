import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
 
import Colors from '@/constants/Colors';
import { Message } from '@/types';

type ChatMessageProps = {
  message: Message;
};

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.sender === 'user';
  const isSystem = message.sender === 'system';

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
  };

  if (isSystem) {
    return (
      <View style={styles.systemContainer}>
        <Text style={styles.systemText}>{message.text}</Text>
      </View>
    );
  }

  return (
    <View style={[
      styles.container,
      isUser ? styles.userContainer : styles.assistantContainer
    ]}>
      <View style={[
        styles.bubble,
        isUser ? styles.userBubble : styles.assistantBubble
      ]}>
        <Text style={[
          styles.message,
          isUser ? styles.userMessage : styles.assistantMessage
        ]}>
          {message.text}
        </Text>
      </View>
      <Text style={styles.timestamp}>{formatTime(message.timestamp)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
    maxWidth: '80%',
  },
  userContainer: {
    alignSelf: 'flex-end',
  },
  assistantContainer: {
    alignSelf: 'flex-start',
  },
  bubble: {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 1,
    shadowColor: Colors.neutral.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  userBubble: {
    backgroundColor: Colors.primary.default,
    borderBottomRightRadius: 4,
  },
  assistantBubble: {
    backgroundColor: Colors.neutral.lighter,
    borderBottomLeftRadius: 4,
  },
  message: {
    fontSize: 16,
    lineHeight: 24,
  },
  userMessage: {
    color: Colors.neutral.white,
  },
  assistantMessage: {
    color: Colors.neutral.darkest,
  },
  timestamp: {
    fontSize: 12,
    color: Colors.neutral.medium,
    marginTop: 4,
    marginHorizontal: 4,
  },
  systemContainer: {
    alignItems: 'center',
    marginVertical: 16,
  },
  systemText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontStyle: 'italic',
  },
});