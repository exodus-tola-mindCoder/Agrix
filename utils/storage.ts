import AsyncStorage from '@react-native-async-storage/async-storage';
import { Language } from '../constants/Translations';
import { Message, ConversationHistoryItem } from '../types/index';

const LANGUAGE_KEY = 'agrix_language';
const MESSAGE_HISTORY_KEY = 'agrix_message_history';
const CONVERSATION_HISTORY_KEY = 'agrix_conversation_history';
const ONBOARDING_COMPLETED_KEY = 'agrix_onboarding_completed';

export const storeLanguage = async (language: Language): Promise<void> => {
  try {
    await AsyncStorage.setItem(LANGUAGE_KEY, language);
  } catch (error) {
    console.error('Error storing language preference:', error);
  }
};

export const getLanguage = async (): Promise<Language | null> => {
  try {
    const language = await AsyncStorage.getItem(LANGUAGE_KEY);
    return language as Language | null;
  } catch (error) {
    console.error('Error retrieving language preference:', error);
    return null;
  }
};

export const storeMessages = async (messages: Message[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(MESSAGE_HISTORY_KEY, JSON.stringify(messages));
  } catch (error) {
    console.error('Error storing messages:', error);
  }
};

export const getMessages = async (): Promise<Message[]> => {
  try {
    const messagesJson = await AsyncStorage.getItem(MESSAGE_HISTORY_KEY);
    return messagesJson ? JSON.parse(messagesJson) : [];
  } catch (error) {
    console.error('Error retrieving messages:', error);
    return [];
  }
};

export const storeConversationHistory = async (history: ConversationHistoryItem[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(CONVERSATION_HISTORY_KEY, JSON.stringify(history));
  } catch (error) {
    console.error('Error storing conversation history:', error);
  }
};

export const getConversationHistory = async (): Promise<ConversationHistoryItem[]> => {
  try {
    const historyJson = await AsyncStorage.getItem(CONVERSATION_HISTORY_KEY);
    return historyJson ? JSON.parse(historyJson) : [];
  } catch (error) {
    console.error('Error retrieving conversation history:', error);
    return [];
  }
};

export const clearConversationHistory = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(MESSAGE_HISTORY_KEY);
    await AsyncStorage.removeItem(CONVERSATION_HISTORY_KEY);
  } catch (error) {
    console.error('Error clearing conversation history:', error);
  }
};

export const setOnboardingCompleted = async (): Promise<void> => {
  try {
    await AsyncStorage.setItem(ONBOARDING_COMPLETED_KEY, 'true');
  } catch (error) {
    console.error('Error storing onboarding status:', error);
  }
};

export const hasCompletedOnboarding = async (): Promise<boolean> => {
  try {
    const completed = await AsyncStorage.getItem(ONBOARDING_COMPLETED_KEY);
    return completed === 'true';
  } catch (error) {
    console.error('Error retrieving onboarding status:', error);
    return false;
  }
};