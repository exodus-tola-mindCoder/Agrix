import { Audio } from "expo-av";
import React, { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TestRecordingScreen() {
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [audioUri, setAudioUri] = useState<string | null>(null);
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  const startRecording = async () => {
    try {
      const { granted } = await Audio.requestPermissionsAsync();
      if (!granted) {
        alert("Microphone permission denied");
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording: newRecording } = await Audio.Recording.createAsync({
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
      });

      setRecording(newRecording);
      setIsRecording(true);
      console.log("Recording started");
    } catch (err) {
      console.error("Failed to start recording", err);
      alert("Failed to start recording: " + err);
    }
  };

  const stopRecording = async () => {
    if (!recording) return;

    try {
      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();
      setAudioUri(uri);
      setRecording(null);
      setIsRecording(false);
      console.log("Recording stopped, URI:", uri);
      alert("Recording saved! URI: " + uri);
    } catch (err) {
      console.error("Failed to stop recording", err);
      alert("Failed to stop recording: " + err);
    }
  };

  const playRecording = async () => {
    if (!audioUri) {
      alert("No recording to play");
      return;
    }

    try {
      const { sound: newSound } = await Audio.Sound.createAsync({ uri: audioUri });
      setSound(newSound);
      await newSound.playAsync();
      console.log("Playing recording");
    } catch (err) {
      console.error("Failed to play recording", err);
      alert("Failed to play recording: " + err);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Test Recording</Text>
      
      <View style={styles.buttonContainer}>
        <Button
          title={isRecording ? "Recording..." : "Start Recording"}
          onPress={startRecording}
          disabled={isRecording}
          color="#007AFF"
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Stop Recording"
          onPress={stopRecording}
          disabled={!isRecording}
          color="#FF3B30"
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Play Recording"
          onPress={playRecording}
          disabled={!audioUri}
          color="#34C759"
        />
      </View>

      {audioUri && (
        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>Recording saved!</Text>
          <Text style={styles.uriText} numberOfLines={3}>
            {audioUri}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  buttonContainer: {
    marginVertical: 10,
  },
  infoContainer: {
    marginTop: 30,
    padding: 15,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
  },
  infoText: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    color: "#34C759",
  },
  uriText: {
    fontSize: 12,
    color: "#666",
  },
});
