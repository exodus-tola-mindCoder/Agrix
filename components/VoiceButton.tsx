import { Colors } from '@/constants/Colors';
import { Language, getTranslation } from '@/constants/Translations';
import { Mic } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming
} from 'react-native-reanimated';

type VoiceButtonProps = {
  onStart: () => void;
  onStop: () => void;
  isRecording: boolean;
  isProcessing: boolean;
  language: Language;
};

export default function VoiceButton({
  onStart,
  onStop,
  isRecording,
  isProcessing,
  language,
  error,
}: VoiceButtonProps & { error: string | null }) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (isRecording) {
      scale.value = withRepeat(
        withTiming(1.2, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      );
      opacity.value = withRepeat(
        withTiming(0.7, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      );
    } else {
      scale.value = withTiming(1);
      opacity.value = withTiming(1);
    }
  }, [isRecording, opacity, scale]);

  const animatedStyles = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  const handlePress = () => {
    if (isRecording) {
      onStop();
    } else {
      onStart();
    }
  };

  return (
    <View style={styles.container}>
      {error && (
        <Text style={styles.errorText}>{getTranslation(language, 'errorOccurred')}: {error}</Text>
      )}
      {isProcessing ? (
        <View style={styles.processingContainer}>
          <ActivityIndicator size="large" color={Colors.primary.default} />
          <Text style={styles.processingText}>
            {getTranslation(language, 'processingAudio')}
          </Text>
        </View>
      ) : (
        <>
          <Animated.View style={[styles.pulseContainer, animatedStyles]}>
            <TouchableOpacity
              style={[
                styles.button,
                isRecording ? styles.recordingButton : null
              ]}
              onPress={handlePress}
              disabled={isProcessing}
            >
              <Mic
                size={32}
                color={isRecording ? Colors.error.default : Colors.primary.default}
              />
            </TouchableOpacity>
          </Animated.View>
          <Text style={styles.label}>
            {isRecording
              ? getTranslation(language, 'recording')
              : getTranslation(language, 'tapToSpeak')}
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  pulseContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary.light + '20', // 20% opacity
  },
  button: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.neutral.white,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: Colors.neutral.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  recordingButton: {
    backgroundColor: Colors.error.light + '20', // 20% opacity
  },
  label: {
    marginTop: 12,
    fontSize: 16,
    color: Colors.neutral.darkest,
    fontWeight: '500',
  },
  processingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 100,
  },
  processingText: {
    marginTop: 12,
    fontSize: 16,
    color: Colors.neutral.dark,
  },
  errorText: {
    color: Colors.error.default,
    fontSize: 14,
    marginBottom: 8,
    textAlign: 'center',
  },
});