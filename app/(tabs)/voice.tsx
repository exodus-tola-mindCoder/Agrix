import { Send, Trash2 } from "lucide-react-native";
import React, { useEffect, useRef, useState } from "react";
import {
    FlatList,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Colors from "@/constants/Colors";

import {
    clearConversationHistory,
    getConversationHistory,
    getLanguage,
    getMessages,
    storeConversationHistory,
    storeMessages,
} from "@/utils/storage";

import { Language, getTranslation } from "@/constants/Translations";
import { ConversationHistoryItem, Message } from "@/types";
import { generateChatResponse, transcribeAudio } from "@/utils/api";

import ChatMessage from "@/components/ChatMessage";
import VoiceButton from "@/components/VoiceButton";
import { useAudioRecording } from "@/hooks/useAudio";

function VoiceScreen() {
  const [language, setLanguage] = useState<Language>("am");
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [conversationHistory, setConversationHistory] = useState<
    ConversationHistoryItem[]
  >([]);
  const [isProcessingAudio, setIsProcessingAudio] = useState(false);

  const flatListRef = useRef<FlatList>(null);
  const {
    isRecording,
    audioUri,
    startRecording,
    stopRecording,
    resetRecording,
  } = useAudioRecording();

  useEffect(() => {
    const loadData = async () => {
      const savedLanguage = await getLanguage();
      if (savedLanguage) {
        setLanguage(savedLanguage);
      }

      const savedMessages = await getMessages();
      if (savedMessages.length > 0) {
        setMessages(savedMessages);
      }

      const savedHistory = await getConversationHistory();
      if (savedHistory.length > 0) {
        setConversationHistory(savedHistory);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    // Save messages when they change
    if (messages.length > 0) {
      storeMessages(messages);
    }
  }, [messages]);

  useEffect(() => {
    // Save conversation history when it changes
    if (conversationHistory.length > 0) {
      storeConversationHistory(conversationHistory);
    }
  }, [conversationHistory]);

  const addMessage = (
    text: string,
    sender: "user" | "assistant" | "system",
  ) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, newMessage]);

    // Scroll to the bottom
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);

    return newMessage;
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = addMessage(inputText, "user");
    setInputText("");
    await processUserInput(userMessage.text);
  };

  const handleVoiceStart = () => {
    startRecording();
  };

  const handleVoiceStop = async () => {
    const uri = await stopRecording();
    if (uri) {
      setIsProcessingAudio(true);
      try {
        const transcribedText = await transcribeAudio(uri, language);
        if (transcribedText) {
          const userMessage = addMessage(transcribedText, "user");
          await processUserInput(userMessage.text);
        } else {
          addMessage(
            "I couldn't understand what you said. Please try again.",
            "system",
          );
        }
      } catch (error) {
        console.error("Error processing voice input:", error);
        addMessage(
          "There was an error processing your voice input. Please try again.",
          "system",
        );
      } finally {
        setIsProcessingAudio(false);
        resetRecording();
      }
    }
  };

  const processUserInput = async (text: string) => {
    setIsLoading(true);
    addMessage(getTranslation(language, "aiThinking"), "system");

    try {
      // Add to conversation history
      const updatedHistory = [
        ...conversationHistory,
        { role: "user", content: text },
      ];

      // Call API
      const response = await generateChatResponse(
        text,
        language,
        conversationHistory,
      );

      // Remove the "thinking" message
      setMessages((prev) =>
        prev.filter(
          (msg) => msg.text !== getTranslation(language, "aiThinking"),
        ),
      );

      if (response.error) {
        addMessage(
          `Error: ${response.error.message || "Something went wrong"}`,
          "system",
        );
      } else {
        // Add AI response
        addMessage(response.response_text, "assistant");

        // Update conversation history
        setConversationHistory([
          ...updatedHistory,
          { role: "assistant", content: response.response_text },
        ]);
      }
    } catch (error) {
      console.error("Error generating response:", error);
      // Remove the "thinking" message
      setMessages((prev) =>
        prev.filter(
          (msg) => msg.text !== getTranslation(language, "aiThinking"),
        ),
      );

      addMessage(
        "Sorry, I had trouble connecting to the server. Please check your connection and try again.",
        "system",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = async () => {
    await clearConversationHistory();
    setMessages([]);
    setConversationHistory([]);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AgriVoice</Text>
        {messages.length > 0 && (
          <TouchableOpacity
            onPress={handleClearHistory}
            style={styles.clearButton}
          >
            <Trash2 size={20} color={Colors.neutral.medium} />
          </TouchableOpacity>
        )}
      </View>

      {messages.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            {getTranslation(language, "whatToKnow")}
          </Text>
          <Text style={styles.emptySubtext}>
            Ask me anything about farming, crops, or livestock.
          </Text>
        </View>
      ) : (
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={({ item }) => <ChatMessage message={item} />}
          keyExtractor={(item) => item.id}
          style={styles.messageList}
          contentContainerStyle={styles.messageListContent}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
          }
        />
      )}

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
        style={styles.inputContainer}
      >
        {!isRecording && !isProcessingAudio && (
          <TextInput
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder={getTranslation(language, "typeHere")}
            placeholderTextColor={Colors.neutral.medium}
            returnKeyType="send"
            onSubmitEditing={handleSendMessage}
            editable={!isLoading}
          />
        )}

        {!isRecording && !isProcessingAudio && (
          <TouchableOpacity
            style={[
              styles.sendButton,
              !inputText.trim() && styles.disabledButton,
            ]}
            onPress={handleSendMessage}
            disabled={!inputText.trim() || isLoading}
          >
            <Send size={20} color={Colors.neutral.white} />
          </TouchableOpacity>
        )}
      </KeyboardAvoidingView>

      <View style={styles.voiceButtonContainer}>
        <VoiceButton
          onStart={handleVoiceStart}
          onStop={handleVoiceStop}
          isRecording={isRecording}
          isProcessing={isProcessingAudio}
          language={language}
          error={null}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral.white,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.lighter,
    backgroundColor: Colors.neutral.white,
  },
  headerTitle: {
    fontFamily: "Inter-Bold",
    fontSize: 18,
    color: Colors.primary.default,
  },
  clearButton: {
    padding: 8,
  },
  messageList: {
    flex: 1,
  },
  messageListContent: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  inputContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral.lighter,
    backgroundColor: Colors.neutral.white,
    zIndex: 10,
  },
  input: {
    flex: 1,
    height: 48,
    backgroundColor: Colors.neutral.lightest,
    borderRadius: 24,
    paddingHorizontal: 16,
    fontFamily: "Inter-Regular",
    fontSize: 16,
    color: Colors.neutral.darkest,
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary.default,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  disabledButton: {
    backgroundColor: Colors.neutral.light,
  },
  voiceButtonContainer: {
    position: "absolute",
    bottom: 70,
    left: 0,
    right: 0,
    alignItems: "center",
    backgroundColor: "transparent",
    zIndex: 5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  emptyText: {
    fontFamily: "Inter-Bold",
    fontSize: 24,
    color: Colors.neutral.darkest,
    textAlign: "center",
    marginBottom: 16,
  },
  emptySubtext: {
    fontFamily: "Inter-Regular",
    fontSize: 16,
    color: Colors.neutral.dark,
    textAlign: "center",
  },
});

export default VoiceScreen;