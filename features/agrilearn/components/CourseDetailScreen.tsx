import { Language, getTranslation } from '@/constants/Translations';
import { ArrowLeft, BookOpen, Lock, Play, Star, Volume2 } from 'lucide-react-native';
import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Course } from '../types';

interface CourseDetailScreenProps {
  course: Course;
  language: Language;
  isPremiumUser: boolean;
  isEnrolled: boolean;
  isCompleted: boolean;
  onEnroll: () => void;
  onBack: () => void;
}

export const CourseDetailScreen: React.FC<CourseDetailScreenProps> = ({
  course,
  language,
  isPremiumUser,
  isEnrolled,
  isCompleted,
  onEnroll,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<'video' | 'audio' | 'article'>('video');

  const canAccess = !course.isPremium || isPremiumUser;

  const handleContentAccess = (type: 'video' | 'audio' | 'article') => {
    if (!canAccess) {
      Alert.alert(
        getTranslation(language, 'locked'),
        getTranslation(language, 'upgradeToAccess')
      );
      return;
    }

    if (!isEnrolled) {
      Alert.alert(
        getTranslation(language, 'enrollRequired'),
        getTranslation(language, 'enrollFirst')
      );
      return;
    }

    // Here you would implement the actual content playback
    Alert.alert(
      getTranslation(language, 'comingSoon'), 
      `${getTranslation(language, type)} ${getTranslation(language, 'playbackImplemented')}`
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <ArrowLeft size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {getTranslation(language, 'courseDetails')}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.courseInfo}>
          <Text style={styles.courseTitle}>{course.title}</Text>
          <Text style={styles.courseDescription}>{course.description}</Text>
          
          <View style={styles.courseMeta}>
            <Text style={styles.duration}>
              {course.duration} {getTranslation(language, 'minutes')}
            </Text>
            {course.isPremium && (
              <View style={styles.premiumBadge}>
                <Text style={styles.premiumText}>
                  {getTranslation(language, 'premium')}
                </Text>
              </View>
            )}
          </View>

          {isCompleted && (
            <View style={styles.completedBadge}>
              <Star size={16} color="#FFD700" />
              <Text style={styles.completedText}>Completed</Text>
            </View>
          )}
        </View>

        {!canAccess && (
          <View style={styles.lockOverlay}>
            <Lock size={48} color="#999" />
            <Text style={styles.lockText}>
              {getTranslation(language, 'unlock')} premium to access
            </Text>
            <TouchableOpacity style={styles.upgradeButton}>
              <Text style={styles.upgradeButtonText}>
                {getTranslation(language, 'upgradeNow')}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {canAccess && !isEnrolled && (
          <TouchableOpacity onPress={onEnroll} style={styles.enrollButton}>
            <Text style={styles.enrollButtonText}>
              {getTranslation(language, 'enrollInCourse')}
            </Text>
          </TouchableOpacity>
        )}

        {canAccess && isEnrolled && (
          <View style={styles.contentTabs}>
            <View style={styles.tabButtons}>
              {course.videoUrl && (
                <TouchableOpacity
                  style={[styles.tabButton, activeTab === 'video' && styles.activeTab]}
                  onPress={() => setActiveTab('video')}
                >
                  <Play size={16} color={activeTab === 'video' ? '#fff' : '#2E7D32'} />
                  <Text style={[
                    styles.tabText,
                    activeTab === 'video' && styles.activeTabText
                  ]}>
                    {getTranslation(language, 'video')}
                  </Text>
                </TouchableOpacity>
              )}
              
              {course.audioUrl && (
                <TouchableOpacity
                  style={[styles.tabButton, activeTab === 'audio' && styles.activeTab]}
                  onPress={() => setActiveTab('audio')}
                >
                  <Volume2 size={16} color={activeTab === 'audio' ? '#fff' : '#2E7D32'} />
                  <Text style={[
                    styles.tabText,
                    activeTab === 'audio' && styles.activeTabText
                  ]}>
                    {getTranslation(language, 'audio')}
                  </Text>
                </TouchableOpacity>
              )}
              
              {course.articleContent && (
                <TouchableOpacity
                  style={[styles.tabButton, activeTab === 'article' && styles.activeTab]}
                  onPress={() => setActiveTab('article')}
                >
                  <BookOpen size={16} color={activeTab === 'article' ? '#fff' : '#2E7D32'} />
                  <Text style={[
                    styles.tabText,
                    activeTab === 'article' && styles.activeTabText
                  ]}>
                    {getTranslation(language, 'article')}
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.contentArea}>
              {activeTab === 'video' && course.videoUrl && (
                <TouchableOpacity
                  style={styles.playButton}
                  onPress={() => handleContentAccess('video')}
                >
                  <Play size={48} color="#fff" />
                  <Text style={styles.playButtonText}>
                    {getTranslation(language, 'playVideo')}
                  </Text>
                </TouchableOpacity>
              )}

              {activeTab === 'audio' && course.audioUrl && (
                <TouchableOpacity
                  style={styles.playButton}
                  onPress={() => handleContentAccess('audio')}
                >
                  <Volume2 size={48} color="#fff" />
                  <Text style={styles.playButtonText}>
                    {getTranslation(language, 'playAudio')}
                  </Text>
                </TouchableOpacity>
              )}

              {activeTab === 'article' && course.articleContent && (
                <View style={styles.articleContainer}>
                  <Text style={styles.articleContent}>{course.articleContent}</Text>
                </View>
              )}
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#2E7D32',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  content: {
    padding: 20,
  },
  courseInfo: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  courseTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  courseDescription: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 16,
  },
  courseMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  duration: {
    fontSize: 14,
    color: '#999',
  },
  premiumBadge: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  premiumText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  completedText: {
    fontSize: 14,
    color: '#FFD700',
    fontWeight: 'bold',
  },
  lockOverlay: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
    marginBottom: 20,
  },
  lockText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginVertical: 16,
  },
  upgradeButton: {
    backgroundColor: '#FF9800',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
  },
  upgradeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  enrollButton: {
    backgroundColor: '#2E7D32',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  enrollButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  contentTabs: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
  },
  tabButtons: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 8,
  },
  activeTab: {
    backgroundColor: '#2E7D32',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2E7D32',
  },
  activeTabText: {
    color: '#fff',
  },
  contentArea: {
    padding: 20,
    minHeight: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2E7D32',
    borderRadius: 60,
    width: 120,
    height: 120,
  },
  playButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 8,
  },
  articleContainer: {
    width: '100%',
  },
  articleContent: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
});