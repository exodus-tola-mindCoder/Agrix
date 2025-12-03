/* eslint-disable import/no-unresolved */
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Language, getTranslation } from '@/constants/Translations';
import Colors from '@/constants/Colors';

type LanguageSelectorProps = {
  selectedLanguage: Language;
  onSelectLanguage: (language: Language) => void;
};

export default function LanguageSelector({
  selectedLanguage,
  onSelectLanguage
}: LanguageSelectorProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {getTranslation(selectedLanguage, 'selectLanguage')}
      </Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.languageButton,
            selectedLanguage === 'am' && styles.selectedButton
          ]}
          onPress={() => onSelectLanguage('am')}
        >
          <Text style={[
            styles.buttonText,
            selectedLanguage === 'am' && styles.selectedButtonText
          ]}>
            {getTranslation(selectedLanguage, 'amharic')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.languageButton,
            selectedLanguage === 'om' && styles.selectedButton
          ]}
          onPress={() => onSelectLanguage('om')}
        >
          <Text style={[
            styles.buttonText,
            selectedLanguage === 'om' && styles.selectedButtonText
          ]}>
            {getTranslation(selectedLanguage, 'afaanOromo')}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
    color: Colors.neutral.darkest,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginHorizontal: 16,
  },
  languageButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: Colors.neutral.lighter,
    marginHorizontal: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.neutral.lighter,
  },
  selectedButton: {
    borderColor: Colors.primary.default,
    backgroundColor: Colors.primary.light + '20', // 20% opacity
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.neutral.darkest,
  },
  selectedButtonText: {
    color: Colors.primary.dark,
    fontWeight: '700',
  },
});