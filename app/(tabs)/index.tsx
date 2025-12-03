import { router } from 'expo-router';
import { MessageSquare, Mic } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '../../constants/Colors';
import { Language, getTranslation } from '../../constants/Translations';
import { getLanguage } from '../../utils/storage';

export default function HomeScreen() {
  const [language, setLanguage] = useState<Language>('am');

  useEffect(() => {
    const loadLanguage = async () => {
      const savedLanguage = await getLanguage();
      if (savedLanguage) {
        setLanguage(savedLanguage);
      }
    };

    loadLanguage();
  }, []);

  const navigateToVoice = () => {
    router.push('/voice');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.appTitle}>AgriX</Text>
        </View>

        <View style={styles.heroContainer}>
          <Image
            source={{ uri: 'https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg' }}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.heroOverlay}>
            <Text style={styles.heroTitle}>
              {getTranslation(language, 'whatToKnow')}
            </Text>
          </View>
        </View>

        <View style={styles.optionsContainer}>
          <TouchableOpacity
            style={styles.optionCard}
            onPress={navigateToVoice}
          >
            <View style={styles.optionIconContainer}>
              <Mic size={32} color={Colors.primary.default} />
            </View>
            <Text style={styles.optionTitle}>
              {getTranslation(language, 'askByVoice')}
            </Text>
            <Text style={styles.optionDescription}>
              Speak directly to AgriVoice
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.optionCard}
            onPress={navigateToVoice}
          >
            <View style={styles.optionIconContainer}>
              <MessageSquare size={32} color={Colors.primary.default} />
            </View>
            <Text style={styles.optionTitle}>
              {getTranslation(language, 'askByText')}
            </Text>
            <Text style={styles.optionDescription}>
              Type your questions
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.featuresContainer}>
          <Text style={styles.featuresTitle}>AgriVoice Features</Text>

          <View style={styles.featureItem}>
            <View style={styles.featureDot} />
            <Text style={styles.featureText}>Get expert advice on crops and livestock</Text>
          </View>

          <View style={styles.featureItem}>
            <View style={styles.featureDot} />
            <Text style={styles.featureText}>Learn about pest control techniques</Text>
          </View>

          <View style={styles.featureItem}>
            <View style={styles.featureDot} />
            <Text style={styles.featureText}>Get weather and climate information</Text>
          </View>

          <View style={styles.featureItem}>
            <View style={styles.featureDot} />
            <Text style={styles.featureText}>Ask questions in Amharic or Afaan Oromo</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral.white,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 32,
  },
  header: {
    paddingTop: 16,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  appTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: Colors.primary.default,
  },
  heroContainer: {
    position: 'relative',
    width: '100%',
    height: 200,
    marginBottom: 24,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  heroTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: Colors.neutral.white,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  optionCard: {
    width: '48%',
    backgroundColor: Colors.neutral.lightest,
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: Colors.neutral.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  optionIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.neutral.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    elevation: 1,
    shadowColor: Colors.neutral.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  optionTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: Colors.neutral.darkest,
    marginBottom: 8,
  },
  optionDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: Colors.neutral.dark,
  },
  featuresContainer: {
    paddingHorizontal: 24,
  },
  featuresTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    color: Colors.neutral.darkest,
    marginBottom: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary.default,
    marginRight: 12,
  },
  featureText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: Colors.neutral.dark,
    flex: 1,
  },
});