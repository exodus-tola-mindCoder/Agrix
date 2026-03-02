import { Audio } from "expo-av";
import { useCallback, useEffect, useState } from "react";

export function useAudioRecording() {
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [audioUri, setAudioUri] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  const stopRecording = useCallback(async () => {
    if (!recording) {
      console.log("No recording to stop");
      return null;
    }

    try {
      console.log("Stopping recording...");
      const currentRecording = recording;
      
      // Clear the recording state first to prevent double-stop
      setRecording(null);
      setIsRecording(false);
      
      await currentRecording.stopAndUnloadAsync();

      const uri = currentRecording.getURI();
      if (!uri) {
        throw new Error("No recording URI available");
      }

      console.log("Recording stopped, URI:", uri);
      setAudioUri(uri);

      return uri;
    } catch (err) {
      console.error("Failed to stop recording", err);
      setError("Failed to stop recording");
      setRecording(null);
      setIsRecording(false);
      return null;
    }
  }, [recording]);

  useEffect(() => {
    // Initialize Audio
    Audio.setAudioModeAsync({
      allowsRecordingIOS: true,
      playsInSilentModeIOS: true,
    }).catch((err: Error) => {
      console.error("Failed to initialize audio:", err);
    });

    return () => {
      // Cleanup on unmount
      if (recording && isRecording) {
        recording.stopAndUnloadAsync().catch((err) => {
          console.log("Cleanup: Recording already stopped", err);
        });
      }
      if (sound) {
        sound.unloadAsync().catch((err) => {
          console.log("Cleanup: Sound already unloaded", err);
        });
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      // Request permissions
      const { granted } = await Audio.requestPermissionsAsync();

      if (!granted) {
        setError("Permission to record audio was denied");
        return;
      }

      // Start recording with options optimized for Addis AI (16kHz, Mono)
      const recordingOptions = {
        android: {
          extension: ".m4a",
          outputFormat: Audio.AndroidOutputFormat.MPEG_4,
          audioEncoder: Audio.AndroidAudioEncoder.AAC,
          sampleRate: 16000,
          numberOfChannels: 1,
          bitRate: 128000,
        },
        ios: {
          extension: ".m4a",
          audioQuality: Audio.IOSAudioQuality.HIGH,
          sampleRate: 16000,
          numberOfChannels: 1,
          bitRate: 128000,
          linearPCMBitDepth: 16,
          linearPCMIsBigEndian: false,
          linearPCMIsFloat: false,
        },
        web: {},
      };

      const { recording: newRecording } =
        await Audio.Recording.createAsync(recordingOptions);

      setRecording(newRecording);
      setIsRecording(true);
      setError(null);
    } catch (err) {
      console.error("Failed to start recording", err);
      setError("Failed to start recording");
    }
  };

  const playAudio = async (uri: string) => {
    try {
      const { sound: newSound } = await Audio.Sound.createAsync({ uri });
      setSound(newSound);

      await newSound.playAsync();
    } catch (err) {
      console.error("Failed to play audio", err);
      setError("Failed to play audio");
    }
  };

  const resetRecording = () => {
    setAudioUri(null);
    setError(null);
    // Note: Audio file cleanup removed - files are temporary and will be cleaned by OS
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
