import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, ScrollView, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getLanguage, storeLanguage } from '@/utils/storage';
import { Language, getTranslation } from '@/constants/Translations';
import { ChevronRight, Globe, Info, CircleHelp as HelpCircle } from 'lucide-react-native';
import Colors from '@/constants/Colors';

export default function SettingsScreen() {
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

  const toggleLanguage = async () => {
    const newLanguage: Language = language === 'am' ? 'om' : 'am';
    setLanguage(newLanguage);
    await storeLanguage(newLanguage);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{getTranslation(language, 'settings')}</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{getTranslation(language, 'selectLanguage')}</Text>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Globe size={24} color={Colors.primary.default} style={styles.settingIcon} />
              <View>
                <Text style={styles.settingTitle}>{getTranslation(language, 'switchLanguage')}</Text>
                <Text style={styles.settingDescription}>
                  {language === 'am' ? 'አማርኛ' : 'Afaan Oromoo'}
                </Text>
              </View>
            </View>
            <Switch
              value={language === 'om'}
              onValueChange={toggleLanguage}
              trackColor={{ false: Colors.neutral.light, true: Colors.primary.light }}
              thumbColor={language === 'om' ? Colors.primary.default : Colors.neutral.medium}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{getTranslation(language, 'about')}</Text>

          <TouchableOpacity
            style={styles.settingRow}
            onPress={() => { }}
          >
            <View style={styles.settingInfo}>
              <Info size={24} color={Colors.primary.default} style={styles.settingIcon} />
              <View>
                <Text style={styles.settingTitle}>About AgriX</Text>
                <Text style={styles.settingDescription}>
                  {getTranslation(language, 'appDescription')}
                </Text>
              </View>
            </View>
            <ChevronRight size={20} color={Colors.neutral.medium} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.settingRow}
            onPress={() => { }}
          >
            <View style={styles.settingInfo}>
              <HelpCircle size={24} color={Colors.primary.default} style={styles.settingIcon} />
              <View>
                <Text style={styles.settingTitle}>Help & Support</Text>
                <Text style={styles.settingDescription}>
                  Get help using the app
                </Text>
              </View>
            </View>
            <ChevronRight size={20} color={Colors.neutral.medium} />
          </TouchableOpacity>
        </View>

        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>AgriX v1.0.0</Text>
          <Text style={styles.copyrightText}>© 2025 AgriX Technologies</Text>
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
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.lighter,
    backgroundColor: Colors.neutral.white,
  },
  headerTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    color: Colors.primary.default,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    color: Colors.neutral.darkest,
    marginVertical: 16,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.lighter,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    marginRight: 16,
  },
  settingTitle: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: Colors.neutral.darkest,
  },
  settingDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: Colors.neutral.dark,
    marginTop: 4,
  },
  versionContainer: {
    alignItems: 'center',
    marginVertical: 32,
    paddingBottom: 16,
  },
  versionText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: Colors.neutral.medium,
    marginBottom: 4,
  },
  copyrightText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: Colors.neutral.medium,
  },
});