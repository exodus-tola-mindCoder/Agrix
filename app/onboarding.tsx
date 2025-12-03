import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import LanguageSelector from '@/components/LanguageSelector';
import { Language, getTranslation } from '@/constants/Translations';
import { storeLanguage, setOnboardingCompleted } from '@/utils/storage';

export default function Onboarding() {
  const [language, setLanguage] = useState<Language>('am');
  const { height } = useWindowDimensions();

  const handleLanguageSelect = (selectedLanguage: Language) => {
    setLanguage(selectedLanguage);
  };

  const handleContinue = async () => {
    await storeLanguage(language);
    await setOnboardingCompleted();
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.appTitle}>{getTranslation(language, 'appTitle')}</Text>
        </View>

        <View style={styles.imageContainer}>
          <Image
            source={{ uri: 'https://images.pexels.com/photos/2252584/pexels-photo-2252584.jpeg' }}
            style={[styles.heroImage, { height: height * 0.3 }]}
            resizeMode="cover"
          />
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{getTranslation(language, 'welcomeToAgriX')}</Text>

          <Text style={styles.description}>
            {getTranslation(language, 'welcomeDescription')}
          </Text>

          <LanguageSelector
            selectedLanguage={language}
            onSelectLanguage={handleLanguageSelect}
          />

          <TouchableOpacity
            style={styles.continueButton}
            onPress={handleContinue}
          >
            <Text style={styles.continueButtonText}>
              {getTranslation(language, 'continueButton')}
            </Text>
            <ChevronRight size={20} color={Colors.neutral.white} />
          </TouchableOpacity>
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
  },
  header: {
    paddingTop: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  appTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: Colors.primary.default,
  },
  imageContainer: {
    width: '100%',
    overflow: 'hidden',
    marginVertical: 24,
  },
  heroImage: {
    width: '100%',
    borderRadius: 12,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 28,
    marginBottom: 16,
    color: Colors.neutral.darkest,
    textAlign: 'center',
  },
  description: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    lineHeight: 24,
    color: Colors.neutral.dark,
    textAlign: 'center',
    marginBottom: 32,
  },
  continueButton: {
    backgroundColor: Colors.primary.default,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    elevation: 2,
    shadowColor: Colors.neutral.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  continueButtonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    color: Colors.neutral.white,
    marginRight: 8,
  },
});