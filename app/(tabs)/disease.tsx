import { getTranslation, Language } from "@/constants/Translations";
import { detectDisease, DiseaseDetectionResult } from "@/utils/api";
import { getLanguage } from "@/utils/storage";
import { Ionicons } from "@expo/vector-icons";
import { Audio } from "expo-av";
import * as ImageManipulator from "expo-image-manipulator";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function DiseaseDetectionScreen() {
  const [language, setLanguage] = useState<Language>("am");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DiseaseDetectionResult | null>(null);
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  useEffect(() => {
    const loadLanguage = async () => {
      const savedLanguage = await getLanguage();
      if (savedLanguage) {
        setLanguage(savedLanguage);
      }
    };
    loadLanguage();
  }, []);

  // Request camera permissions
  const requestCameraPermission = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        getTranslation(language, "permissionDenied"),
        getTranslation(language, "cameraPermissionRequired")
      );
      return false;
    }
    return true;
  };

  // Request gallery permissions
  const requestGalleryPermission = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        getTranslation(language, "permissionDenied"),
        getTranslation(language, "galleryPermissionRequired")
      );
      return false;
    }
    return true;
  };

  // Compress image to reduce size
  const compressImage = async (uri: string): Promise<string> => {
    const manipResult = await ImageManipulator.manipulateAsync(
      uri,
      [{ resize: { width: 1024 } }], // Resize to max width 1024px
      { compress: 0.7, format: ImageManipulator.SaveFormat.JPEG }
    );
    return manipResult.uri;
  };

  // Take photo from camera
  const takePhoto = async () => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: "images",
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const compressedUri = await compressImage(result.assets[0].uri);
        setSelectedImage(compressedUri);
        setResult(null);
        await analyzeImage(compressedUri);
      }
    } catch (error) {
      console.error("Error taking photo:", error);
      Alert.alert(
        getTranslation(language, "errorOccurred"),
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  };

  // Pick image from gallery
  const pickFromGallery = async () => {
    const hasPermission = await requestGalleryPermission();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: "images",
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const compressedUri = await compressImage(result.assets[0].uri);
        setSelectedImage(compressedUri);
        setResult(null);
        await analyzeImage(compressedUri);
      }
    } catch (error) {
      console.error("Error picking image:", error);
      Alert.alert(
        getTranslation(language, "errorOccurred"),
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  };

  // Analyze image
  const analyzeImage = async (imageUri: string) => {
    setIsAnalyzing(true);
    try {
      const detectionResult = await detectDisease(imageUri);
      setResult(detectionResult);
    } catch (error) {
      console.error("Error analyzing image:", error);
      Alert.alert(
        getTranslation(language, "errorOccurred"),
        error instanceof Error ? error.message : "Failed to analyze image"
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Play audio result
  const playAudio = async () => {
    if (!result) return;

    try {
      // Stop any currently playing sound
      if (sound) {
        await sound.unloadAsync();
      }

      const resultText = `${getTranslation(language, "diseaseName")}: ${result.disease_name}. ${getTranslation(language, "confidence")}: ${Math.round(result.confidence * 100)}%. ${getTranslation(language, "description")}: ${result.description}. ${getTranslation(language, "treatment")}: ${result.treatment}`;

      // Note: You would integrate with your TTS API here
      // For now, we'll just show an alert
      Alert.alert("Audio", "TTS integration needed");
    } catch (error) {
      console.error("Error playing audio:", error);
    }
  };

  // Reset and analyze another image
  const analyzeAnother = () => {
    setSelectedImage(null);
    setResult(null);
    if (sound) {
      sound.unloadAsync();
      setSound(null);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>
        {getTranslation(language, "diseaseDetection")}
      </Text>

      {!selectedImage && !result && (
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.primaryButton} onPress={takePhoto}>
            <Ionicons name="camera" size={48} color="#fff" />
            <Text style={styles.buttonText}>
              {getTranslation(language, "takePhoto")}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={pickFromGallery}
          >
            <Ionicons name="images" size={40} color="#2E7D32" />
            <Text style={styles.secondaryButtonText}>
              {getTranslation(language, "uploadFromGallery")}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {selectedImage && (
        <View style={styles.imageContainer}>
          <Image source={{ uri: selectedImage }} style={styles.image} />
        </View>
      )}

      {isAnalyzing && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2E7D32" />
          <Text style={styles.loadingText}>
            {getTranslation(language, "analyzing")}
          </Text>
        </View>
      )}

      {result && !isAnalyzing && (
        <View style={styles.resultContainer}>
          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>
              {getTranslation(language, "diseaseName")}
            </Text>
            <Text style={styles.resultValue}>{result.disease_name}</Text>
          </View>

          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>
              {getTranslation(language, "confidence")}
            </Text>
            <Text style={styles.confidenceValue}>
              {Math.round(result.confidence * 100)}%
            </Text>
          </View>

          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>
              {getTranslation(language, "description")}
            </Text>
            <Text style={styles.resultText}>{result.description}</Text>
          </View>

          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>
              {getTranslation(language, "treatment")}
            </Text>
            <Text style={styles.resultText}>{result.treatment}</Text>
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.audioButton} onPress={playAudio}>
              <Ionicons name="volume-high" size={24} color="#fff" />
              <Text style={styles.audioButtonText}>
                {getTranslation(language, "playAudio")}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.analyzeAnotherButton}
              onPress={analyzeAnother}
            >
              <Ionicons name="refresh" size={24} color="#2E7D32" />
              <Text style={styles.analyzeAnotherText}>
                {getTranslation(language, "analyzeAnother")}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  contentContainer: {
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2E7D32",
    textAlign: "center",
    marginBottom: 30,
    marginTop: 20,
  },
  buttonContainer: {
    gap: 20,
    marginTop: 40,
  },
  primaryButton: {
    backgroundColor: "#2E7D32",
    borderRadius: 16,
    padding: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 12,
  },
  secondaryButton: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#2E7D32",
  },
  secondaryButtonText: {
    color: "#2E7D32",
    fontSize: 20,
    fontWeight: "600",
    marginTop: 8,
  },
  imageContainer: {
    marginVertical: 20,
    borderRadius: 16,
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  image: {
    width: "100%",
    height: 300,
    resizeMode: "cover",
  },
  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
  },
  loadingText: {
    fontSize: 20,
    color: "#2E7D32",
    marginTop: 16,
    fontWeight: "600",
  },
  resultContainer: {
    gap: 16,
    marginTop: 20,
  },
  resultCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  resultLabel: {
    fontSize: 16,
    color: "#666",
    marginBottom: 8,
    fontWeight: "600",
  },
  resultValue: {
    fontSize: 24,
    color: "#2E7D32",
    fontWeight: "bold",
  },
  confidenceValue: {
    fontSize: 32,
    color: "#2E7D32",
    fontWeight: "bold",
  },
  resultText: {
    fontSize: 18,
    color: "#333",
    lineHeight: 26,
  },
  actionButtons: {
    gap: 12,
    marginTop: 20,
    marginBottom: 40,
  },
  audioButton: {
    backgroundColor: "#2E7D32",
    borderRadius: 12,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  audioButtonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
  },
  analyzeAnotherButton: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    borderWidth: 2,
    borderColor: "#2E7D32",
  },
  analyzeAnotherText: {
    color: "#2E7D32",
    fontSize: 20,
    fontWeight: "600",
  },
});
