/* eslint-disable import/no-unresolved */
import { Tabs } from 'expo-router';
import { Camera, GraduationCap, Chrome as Home, Mic, Settings } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
 
import Colors from '@/constants/Colors';
import { Language, getTranslation } from '@/constants/Translations';
import { getLanguage } from '@/utils/storage';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

export default function TabLayout() {
  const [language, setLanguage] = useState<Language>('am');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadLanguage = async () => {
      const savedLanguage = await getLanguage();
      if (savedLanguage) {
        setLanguage(savedLanguage);
      }
      setIsLoading(false);
    };

    loadLanguage();
  }, []);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary.default} />
      </View>
    );
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.primary.default,
        tabBarInactiveTintColor: Colors.neutral.medium,
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontFamily: 'Inter-Medium',
          fontSize: 12,
        },
        headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: getTranslation(language, 'home'),
          tabBarIcon: ({ color, size }) => (
            <Home size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="voice"
        options={{
          title: getTranslation(language, 'voice'),
          tabBarIcon: ({ color, size }) => (
            <Mic size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="disease"
        options={{
          title: getTranslation(language, 'diseaseDetection'),
          tabBarIcon: ({ color, size }) => (
            <Camera size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="agrilearn"
        options={{
          title: getTranslation(language, 'agriLearn'),
          tabBarIcon: ({ color, size }) => (
            <GraduationCap size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: getTranslation(language, 'settings'),
          tabBarIcon: ({ color, size }) => (
            <Settings size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="test-recording"
        options={{
          href: null, // Hide from tab bar
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});