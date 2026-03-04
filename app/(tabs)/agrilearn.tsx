import { Language, getTranslation } from '@/constants/Translations';
import { OnboardingScreen } from '@/features/agrilearn/components';
import { useAgriLearn } from '@/features/agrilearn/context/AgriLearnContext';
import { Course } from '@/features/agrilearn/types';
import { getLanguage, storeLanguage } from '@/utils/storage';
import { Award, BookOpen, Clock, Globe, Lock, Play, Star, Users, Volume2 } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const { width } = Dimensions.get('window');

export default function AgriLearnScreen() {
  const [language, setLanguage] = useState<Language>('am');
  const {
    courses,
    mentors,
    user,
    isLoading,
    hasCompletedOnboarding,
    getFreeCourses,
    getPremiumCourses,
    enrollInCourse,
    setOnboardingCompleted,
  } = useAgriLearn();

  useEffect(() => {
    const loadLanguage = async () => {
      const savedLanguage = await getLanguage();
      if (savedLanguage) {
        setLanguage(savedLanguage);
      }
    };
    loadLanguage();

    // Set up a listener for language changes
    const interval = setInterval(async () => {
      const currentLanguage = await getLanguage();
      if (currentLanguage && currentLanguage !== language) {
        setLanguage(currentLanguage);
      }
    }, 1000); // Check every second

    return () => clearInterval(interval);
  }, [language]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2E7D32" />
      </View>
    );
  }

  // Show onboarding if not completed
  if (!hasCompletedOnboarding) {
    return (
      <OnboardingScreen
        language={language}
        onComplete={setOnboardingCompleted}
      />
    );
  }

  const toggleLanguage = async () => {
    const newLanguage: Language = language === 'am' ? 'om' : 'am';
    setLanguage(newLanguage);
    await storeLanguage(newLanguage);
  };

  const freeCourses = getFreeCourses();
  const premiumCourses = getPremiumCourses();

  const renderEnhancedCourse = (course: Course) => {
    const isEnrolled = user.enrolledCourses.includes(course.id);
    const isCompleted = user.completedCourses.includes(course.id);
    const canAccess = !course.isPremium || user.isPremium;

    return (
      <TouchableOpacity
        key={course.id}
        style={[
          styles.enhancedCourseCard,
          !canAccess && styles.lockedCourse,
        ]}
        onPress={() => {
          if (canAccess && !isEnrolled) {
            enrollInCourse(course.id);
          }
        }}
      >
        {/* Course Image Placeholder */}
        <View style={styles.courseImageContainer}>
          <View style={styles.courseImagePlaceholder}>
            <Text style={styles.courseEmoji}>
              {course.category === 'disease-prevention' ? '🌱' : 
               course.category === 'irrigation' ? '💧' :
               course.category === 'soil-management' ? '🌍' :
               course.category === 'vegetable-farming' ? '🥬' :
               course.category === 'livestock' ? '🐄' : '📚'}
            </Text>
          </View>
          
          {/* Status Badges */}
          {isCompleted && (
            <View style={styles.completedBadgeOverlay}>
              <Star size={12} color="#FFD700" />
            </View>
          )}
          
          {!canAccess && (
            <View style={styles.lockOverlay}>
              <Lock size={16} color="#fff" />
            </View>
          )}
        </View>

        {/* Course Content */}
        <View style={styles.courseContent}>
          <Text style={styles.enhancedCourseTitle} numberOfLines={2}>
            {course.title}
          </Text>
          <Text style={styles.enhancedCourseDescription} numberOfLines={2}>
            {course.description}
          </Text>
          
          {/* Course Meta */}
          <View style={styles.enhancedCourseMeta}>
            <View style={styles.durationContainer}>
              <Clock size={12} color="#666" />
              <Text style={styles.durationText}>
                {course.duration}m
              </Text>
            </View>
            
            <View style={styles.languageContainer}>
              <Globe size={12} color="#666" />
              <Text style={styles.languageText}>
                {course.language === 'am' ? 'አማ' : 'ኦሮ'}
              </Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.enhancedCourseActions}>
            {course.videoUrl && (
              <View style={styles.contentTypeIndicator}>
                <Play size={10} color="#2E7D32" />
              </View>
            )}
            {course.audioUrl && (
              <View style={styles.contentTypeIndicator}>
                <Volume2 size={10} color="#2E7D32" />
              </View>
            )}
            {course.articleContent && (
              <View style={styles.contentTypeIndicator}>
                <BookOpen size={10} color="#2E7D32" />
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderEnhancedMentor = (mentor: any) => (
    <TouchableOpacity key={mentor.id} style={styles.enhancedMentorCard}>
      <View style={styles.mentorCardHeader}>
        <View style={styles.mentorAvatar}>
          <Text style={styles.mentorInitials}>
            {mentor.name.split(' ').map((n: string) => n[0]).join('')}
          </Text>
        </View>
        <View style={styles.mentorMainInfo}>
          <Text style={styles.enhancedMentorName}>{mentor.name}</Text>
          <Text style={styles.enhancedMentorSpecialty}>{mentor.specialty}</Text>
          <View style={styles.mentorMetaRow}>
            <Text style={styles.mentorRegionText}>
              📍 {mentor.region}
            </Text>
            <View style={styles.mentorRatingContainer}>
              <Star size={14} color="#FFD700" />
              <Text style={styles.mentorRatingText}>{mentor.rating}</Text>
            </View>
          </View>
        </View>
      </View>
      
      <View style={styles.mentorCardFooter}>
        <View style={styles.mentorPriceContainer}>
          <Text style={styles.mentorPriceLabel}>
            {getTranslation(language, 'perSession')}
          </Text>
          <Text style={styles.mentorPriceValue}>{mentor.pricePerSession} ETB</Text>
        </View>
        <TouchableOpacity style={styles.bookMentorButton}>
          <Text style={styles.bookMentorButtonText}>
            {getTranslation(language, 'bookMentor')}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Enhanced Header with Gradient */}
      <View style={styles.headerContainer}>
        <View style={styles.headerGradient}>
          <View style={styles.headerContent}>
            <View style={styles.headerTop}>
              <View>
                <Text style={styles.welcomeText}>
                  {getTranslation(language, 'welcome')}
                </Text>
                <Text style={styles.title}>
                  {getTranslation(language, 'agriLearn')}
                </Text>
                <Text style={styles.subtitle}>
                  {getTranslation(language, 'agriLearnSubtitle')}
                </Text>
              </View>
              <View style={styles.headerRight}>
                <TouchableOpacity style={styles.languageToggle} onPress={toggleLanguage}>
                  <Globe size={16} color="#fff" />
                  <Text style={styles.languageToggleText}>
                    {language === 'am' ? 'አማ' : 'ኦሮ'}
                  </Text>
                </TouchableOpacity>
                <View style={styles.statsContainer}>
                  <View style={styles.statItem}>
                    <BookOpen size={20} color="#fff" />
                    <Text style={styles.statNumber}>{courses.length}</Text>
                    <Text style={styles.statLabel}>
                      {getTranslation(language, 'courses')}
                    </Text>
                  </View>
                  <View style={styles.statItem}>
                    <Users size={20} color="#fff" />
                    <Text style={styles.statNumber}>{mentors.length}</Text>
                    <Text style={styles.statLabel}>
                      {getTranslation(language, 'mentors')}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Progress Card */}
      <View style={styles.progressCard}>
        <View style={styles.progressHeader}>
          <Award size={24} color="#2E7D32" />
          <Text style={styles.progressTitle}>
            {getTranslation(language, 'yourProgress')}
          </Text>
        </View>
        <View style={styles.progressStats}>
          <View style={styles.progressItem}>
            <Text style={styles.progressNumber}>{user.completedCourses.length}</Text>
            <Text style={styles.progressLabel}>
              {getTranslation(language, 'completed')}
            </Text>
          </View>
          <View style={styles.progressDivider} />
          <View style={styles.progressItem}>
            <Text style={styles.progressNumber}>{user.enrolledCourses.length}</Text>
            <Text style={styles.progressLabel}>
              {getTranslation(language, 'enrolled')}
            </Text>
          </View>
          <View style={styles.progressDivider} />
          <View style={styles.progressItem}>
            <Text style={styles.progressNumber}>{user.isPremium ? '∞' : freeCourses.length}</Text>
            <Text style={styles.progressLabel}>
              {getTranslation(language, 'available')}
            </Text>
          </View>
        </View>
      </View>

      {/* Free Courses Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {getTranslation(language, 'freeCourse')}
          </Text>
          <View style={styles.freeBadge}>
            <Text style={styles.freeBadgeText}>
              {getTranslation(language, 'free').toUpperCase()}
            </Text>
          </View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.courseScroll}>
          {freeCourses.map(renderEnhancedCourse)}
        </ScrollView>
      </View>

      {/* Premium Courses Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {getTranslation(language, 'premiumCourse')}
          </Text>
          <View style={styles.premiumBadge}>
            <Star size={12} color="#fff" />
            <Text style={styles.premiumBadgeText}>
              {getTranslation(language, 'premium').toUpperCase()}
            </Text>
          </View>
        </View>
        
        {!user.isPremium && (
          <View style={styles.upgradeCard}>
            <View style={styles.upgradeContent}>
              <Star size={32} color="#FF9800" />
              <View style={styles.upgradeText}>
                <Text style={styles.upgradeTitle}>
                  {getTranslation(language, 'unlock')} {getTranslation(language, 'premiumContent')}
                </Text>
                <Text style={styles.upgradeDescription}>
                  {getTranslation(language, 'accessAllCourses')}
                </Text>
              </View>
            </View>
            <TouchableOpacity style={styles.upgradeButton}>
              <Text style={styles.upgradeButtonText}>
                {getTranslation(language, 'upgrade')}
              </Text>
            </TouchableOpacity>
          </View>
        )}
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.courseScroll}>
          {premiumCourses.map(renderEnhancedCourse)}
        </ScrollView>
      </View>

      {/* Mentors Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {getTranslation(language, 'mentors')}
        </Text>
        {mentors.map(renderEnhancedMentor)}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FFFE',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FFFE',
  },
  
  // Enhanced Header Styles
  headerContainer: {
    height: 200,
    overflow: 'hidden',
  },
  headerGradient: {
    flex: 1,
    backgroundColor: '#2E7D32',
    paddingTop: 50,
  },
  headerContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flex: 1,
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  languageToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 16,
    gap: 6,
  },
  languageToggleText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  welcomeText: {
    fontSize: 14,
    color: '#E8F5E8',
    marginBottom: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#E8F5E8',
    lineHeight: 22,
  },
  statsContainer: {
    flexDirection: 'column',
    gap: 12,
  },
  statItem: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    minWidth: 60,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 4,
  },
  statLabel: {
    fontSize: 10,
    color: '#E8F5E8',
    marginTop: 2,
  },

  // Progress Card
  progressCard: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: -30,
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginLeft: 8,
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  progressItem: {
    alignItems: 'center',
    flex: 1,
  },
  progressNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  progressLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  progressDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#E0E0E0',
  },

  // Section Styles
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  freeBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  freeBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  premiumBadge: {
    backgroundColor: '#FF9800',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  premiumBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },

  // Course Scroll
  courseScroll: {
    marginBottom: 20,
  },

  // Enhanced Course Card
  enhancedCourseCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginRight: 16,
    width: width * 0.75,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    overflow: 'hidden',
  },
  lockedCourse: {
    opacity: 0.7,
  },
  courseImageContainer: {
    height: 120,
    position: 'relative',
  },
  courseImagePlaceholder: {
    flex: 1,
    backgroundColor: '#E8F5E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  courseEmoji: {
    fontSize: 40,
  },
  completedBadgeOverlay: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#FFD700',
    borderRadius: 12,
    padding: 6,
  },
  lockOverlay: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 12,
    padding: 6,
  },
  courseContent: {
    padding: 16,
  },
  enhancedCourseTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    lineHeight: 22,
  },
  enhancedCourseDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  enhancedCourseMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  durationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  durationText: {
    fontSize: 12,
    color: '#666',
  },
  languageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  languageText: {
    fontSize: 12,
    color: '#666',
  },
  enhancedCourseActions: {
    flexDirection: 'row',
    gap: 8,
  },
  contentTypeIndicator: {
    backgroundColor: '#E8F5E8',
    borderRadius: 12,
    padding: 6,
  },

  // Upgrade Card
  upgradeCard: {
    backgroundColor: '#FFF3E0',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FFE0B2',
  },
  upgradeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  upgradeText: {
    marginLeft: 16,
    flex: 1,
  },
  upgradeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 4,
  },
  upgradeDescription: {
    fontSize: 14,
    color: '#BF360C',
    lineHeight: 20,
  },
  upgradeButton: {
    backgroundColor: '#FF9800',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignSelf: 'flex-start',
  },
  upgradeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },

  // Enhanced Mentor Card
  enhancedMentorCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  mentorCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  mentorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2E7D32',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  mentorInitials: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  mentorMainInfo: {
    flex: 1,
  },
  enhancedMentorName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  enhancedMentorSpecialty: {
    fontSize: 14,
    color: '#2E7D32',
    marginBottom: 8,
  },
  mentorMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mentorRegionText: {
    fontSize: 12,
    color: '#666',
  },
  mentorRatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  mentorRatingText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  mentorCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mentorPriceContainer: {
    alignItems: 'flex-start',
  },
  mentorPriceLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  mentorPriceValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  bookMentorButton: {
    backgroundColor: '#2E7D32',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  bookMentorButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});