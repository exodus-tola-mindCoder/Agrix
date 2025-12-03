import { Audio } from 'expo-av';
import * as FileSystem from 'expo-file-system';
import { useCallback, useEffect, useState } from 'react';
import { Platform } from 'react-native';

export function useAudioRecording() {
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [audioUri, setAudioUri] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  const stopRecording = useCallback(async () => {
    if (!recording || isRecording === false) {
      return;
    }

    try {
      setIsRecording(false);
      await recording.stopAndUnloadAsync();

      const uri = recording.getURI();
      if (!uri) {
        throw new Error('No recording URI available');
      }

      setAudioUri(uri);
      setRecording(null);

      return uri;
    } catch (err) {
      console.error('Failed to stop recording', err);
      setError('Failed to stop recording');
      setRecording(null);
      return null;
    }
  }, [recording, isRecording]);

  useEffect(() => {
    // Initialize Audio
    Audio.setAudioModeAsync({
      allowsRecordingIOS: true,
      playsInSilentModeIOS: true,
    }).catch((err: Error) => {
      console.error('Failed to initialize audio:', err);
    });

    return () => {
      if (recording) {
        stopRecording();
      }
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [recording, sound, stopRecording]);

  const startRecording = async () => {
    try {
      // Request permissions
      const { granted } = await Audio.requestPermissionsAsync();
      
      if (!granted) {
        setError('Permission to record audio was denied');
        return;
      }

      // Start recording
      const { recording: newRecording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      
      setRecording(newRecording);
      setIsRecording(true);
      setError(null);
    } catch (err) {
      console.error('Failed to start recording', err);
      setError('Failed to start recording');
    }
  };

  const playAudio = async (uri: string) => {
    try {
      const { sound: newSound } = await Audio.Sound.createAsync({ uri });
      setSound(newSound);

      await newSound.playAsync();
    } catch (err) {
      console.error('Failed to play audio', err);
      setError('Failed to play audio');
    }
  };

  const resetRecording = () => {
    setAudioUri(null);
    setError(null);
    
    // Clean up the audio file if it exists
    if (audioUri && Platform.OS !== 'web') {
      FileSystem.deleteAsync(audioUri, { idempotent: true }).catch(err => {
        console.error('Error deleting audio file:', err);
      });
    }
  };

  return {
    isRecording,
    audioUri,
    error,
    startRecording,
    stopRecording,
    playAudio,
    resetRecording,
  };
}