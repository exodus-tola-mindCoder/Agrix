import { Language } from "@/constants/Translations";

export interface Course {
  id: string;
  title: string;
  description: string;
  language: Language;
  isPremium: boolean;
  duration: number; // in minutes
  videoUrl?: string;
  audioUrl?: string;
  articleContent?: string;
  thumbnailUrl?: string;
  category: CourseCategory;
  mentorId?: string;
}

export interface Mentor {
  id: string;
  name: string;
  specialty: string;
  region: string;
  pricePerSession: number;
  languages: Language[];
  rating: number;
  profileImage?: string;
  bio: string;
  experience: number; // years
  courses: string[]; // course IDs
}

export interface User {
  id: string;
  name: string;
  isPremium: boolean;
  completedCourses: string[];
  enrolledCourses: string[];
  language: Language;
}

export interface BookingRequest {
  id: string;
  mentorId: string;
  userId: string;
  sessionDate: Date;
  topic: string;
  status: BookingStatus;
  price: number;
}

export type CourseCategory = 
  | "disease-prevention"
  | "irrigation"
  | "soil-management"
  | "vegetable-farming"
  | "livestock"
  | "marketing";

export type BookingStatus = 
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

export type ContentType = "video" | "audio" | "article";

export interface OnboardingStep {
  id: number;
  title: string;
  description: string;
  image?: string;
}