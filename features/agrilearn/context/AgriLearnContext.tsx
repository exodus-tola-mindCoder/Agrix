import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { mockUser, sampleCourses, sampleMentors } from '../data/sampleData';
import { BookingRequest, Course, Mentor, User } from '../types';

interface AgriLearnContextType {
  // Data
  courses: Course[];
  mentors: Mentor[];
  user: User;
  bookings: BookingRequest[];
  
  // State
  isLoading: boolean;
  hasCompletedOnboarding: boolean;
  
  // Actions
  enrollInCourse: (courseId: string) => void;
  completeCourse: (courseId: string) => void;
  upgradeToPremium: () => void;
  bookMentor: (mentorId: string, topic: string, date: Date) => void;
  setOnboardingCompleted: () => void;
  
  // Filters
  getFreeCourses: () => Course[];
  getPremiumCourses: () => Course[];
  getCoursesByCategory: (category: string) => Course[];
  getMentorById: (id: string) => Mentor | undefined;
  getCourseById: (id: string) => Course | undefined;
}

const AgriLearnContext = createContext<AgriLearnContextType | undefined>(undefined);

const ONBOARDING_KEY = '@agrix_onboarding_completed';
const USER_DATA_KEY = '@agrix_user_data';

interface AgriLearnProviderProps {
  children: ReactNode;
}

export const AgriLearnProvider: React.FC<AgriLearnProviderProps> = ({ children }) => {
  const [courses] = useState<Course[]>(sampleCourses);
  const [mentors] = useState<Mentor[]>(sampleMentors);
  const [user, setUser] = useState<User>(mockUser);
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      // Check onboarding status
      const onboardingStatus = await AsyncStorage.getItem(ONBOARDING_KEY);
      setHasCompletedOnboarding(onboardingStatus === 'true');

      // Load user data
      const userData = await AsyncStorage.getItem(USER_DATA_KEY);
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Error loading initial data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveUserData = async (userData: User) => {
    try {
      await AsyncStorage.setItem(USER_DATA_KEY, JSON.stringify(userData));
    } catch (error) {
      console.error('Error saving user data:', error);
    }
  };

  const enrollInCourse = (courseId: string) => {
    const updatedUser = {
      ...user,
      enrolledCourses: [...user.enrolledCourses, courseId]
    };
    setUser(updatedUser);
    saveUserData(updatedUser);
  };

  const completeCourse = (courseId: string) => {
    const updatedUser = {
      ...user,
      completedCourses: [...user.completedCourses, courseId]
    };
    setUser(updatedUser);
    saveUserData(updatedUser);
  };

  const upgradeToPremium = () => {
    const updatedUser = {
      ...user,
      isPremium: true
    };
    setUser(updatedUser);
    saveUserData(updatedUser);
  };

  const bookMentor = (mentorId: string, topic: string, date: Date) => {
    const mentor = mentors.find(m => m.id === mentorId);
    if (!mentor) return;

    const newBooking: BookingRequest = {
      id: Date.now().toString(),
      mentorId,
      userId: user.id,
      sessionDate: date,
      topic,
      status: 'pending',
      price: mentor.pricePerSession
    };

    setBookings([...bookings, newBooking]);
  };

  const setOnboardingCompleted = async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
      setHasCompletedOnboarding(true);
    } catch (error) {
      console.error('Error saving onboarding status:', error);
    }
  };

  // Filter functions
  const getFreeCourses = () => courses.filter(course => !course.isPremium);
  
  const getPremiumCourses = () => courses.filter(course => course.isPremium);
  
  const getCoursesByCategory = (category: string) => 
    courses.filter(course => course.category === category);
  
  const getMentorById = (id: string) => mentors.find(mentor => mentor.id === id);
  
  const getCourseById = (id: string) => courses.find(course => course.id === id);

  const value: AgriLearnContextType = {
    courses,
    mentors,
    user,
    bookings,
    isLoading,
    hasCompletedOnboarding,
    enrollInCourse,
    completeCourse,
    upgradeToPremium,
    bookMentor,
    setOnboardingCompleted,
    getFreeCourses,
    getPremiumCourses,
    getCoursesByCategory,
    getMentorById,
    getCourseById
  };

  return (
    <AgriLearnContext.Provider value={value}>
      {children}
    </AgriLearnContext.Provider>
  );
};

export const useAgriLearn = () => {
  const context = useContext(AgriLearnContext);
  if (context === undefined) {
    throw new Error('useAgriLearn must be used within an AgriLearnProvider');
  }
  return context;
};