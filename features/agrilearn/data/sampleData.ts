import { Course, Mentor, OnboardingStep } from "../types";

export const sampleCourses: Course[] = [
  {
    id: "1",
    title: "የበቆሎ በሽታ መከላከያ ዘዴዎች",
    description: "የበቆሎ ተክሎችን የሚጠቁ ተለመዱ በሽታዎችን እንዴት መለየት እና መከላከል እንደሚቻል ይማሩ።",
    language: "am",
    isPremium: false,
    duration: 45,
    videoUrl: "https://sample-video-url.com/maize-disease",
    audioUrl: "https://sample-audio-url.com/maize-disease",
    thumbnailUrl: "https://sample-image-url.com/maize-thumb",
    category: "disease-prevention",
    mentorId: "1"
  },
  {
    id: "2",
    title: "Mala Bishaan Ammayyaa Haaraa",
    description: "Qonnaa xiqqaaf malawwan bishaan qusachuu dandeessan barbaadaa.",
    language: "om",
    isPremium: true,
    duration: 60,
    videoUrl: "https://sample-video-url.com/irrigation",
    audioUrl: "https://sample-audio-url.com/irrigation",
    thumbnailUrl: "https://sample-image-url.com/irrigation-thumb",
    category: "irrigation",
    mentorId: "2"
  },
  {
    id: "3",
    title: "የአፈር ለምነት አያያዝ",
    description: "የአፈርዎን ጤንነት እና የሰብል ምርትዎን በተረጋገጡ ዘዴዎች ያሻሽሉ።",
    language: "am",
    isPremium: true,
    duration: 50,
    videoUrl: "https://sample-video-url.com/soil-fertility",
    audioUrl: "https://sample-audio-url.com/soil-fertility",
    articleContent: "የአፈር ለምነት ለዘላቂ ግብርና በጣም አስፈላጊ ነው። አፈር የተክሎች መሰረታዊ ምግብ ምንጭ ሲሆን፣ ጤናማ አፈር ጤናማ ተክሎችን ያመጣል። የአፈር ለምነትን ለማሻሻል የተለያዩ ዘዴዎች አሉ፡ የተፈጥሮ ማዳበሪያ መጠቀም፣ የሰብል ዝውውር ማድረግ፣ እና የአፈር መሸርሸርን መከላከል።",
    thumbnailUrl: "https://sample-image-url.com/soil-thumb",
    category: "soil-management",
    mentorId: "1"
  },
  {
    id: "4",
    title: "Qonnaa Kuduraa Qonnaan Bultootaa Xixiqqoof",
    description: "Bakka xiqqaa fi qabeenya daangeffame waliin iddoo kuduraa keessan jalqabaa.",
    language: "om",
    isPremium: false,
    duration: 35,
    videoUrl: "https://sample-video-url.com/vegetable-farming",
    audioUrl: "https://sample-audio-url.com/vegetable-farming",
    thumbnailUrl: "https://sample-image-url.com/vegetable-thumb",
    category: "vegetable-farming",
    mentorId: "3"
  },
  {
    id: "5",
    title: "የእንስሳት ጤና አያያዝ",
    description: "እንስሳቶችዎን ዓመት ሙሉ ጤናማ እና ምርታማ እንዲሆኑ ያድርጉ።",
    language: "am",
    isPremium: true,
    duration: 55,
    videoUrl: "https://sample-video-url.com/livestock",
    audioUrl: "https://sample-audio-url.com/livestock",
    thumbnailUrl: "https://sample-image-url.com/livestock-thumb",
    category: "livestock",
    mentorId: "2"
  }
];

export const sampleMentors: Mentor[] = [
  {
    id: "1",
    name: "ዶክተር አለማየሁ ታደሰ",
    specialty: "የሰብል በሽታ አያያዝ",
    region: "ኦሮሚያ",
    pricePerSession: 150,
    languages: ["am", "om"],
    rating: 4.8,
    bio: "ለ15 ዓመታት በሰብል በሽታ መከላከያ እና አያያዝ ላይ ልምድ ያለው የግብርና ባለሙያ።",
    experience: 15,
    courses: ["1", "3"]
  },
  {
    id: "2",
    name: "ኢንጂነር ፋጡማ አህመድ",
    specialty: "Bishaan fi Bulchiinsa Bishaan",
    region: "የደቡብ ብሔሮች",
    pricePerSession: 200,
    languages: ["am", "om"],
    rating: 4.9,
    bio: "Ogeessi bishaan kan qonnaan bultoota gargaaruuf itti fayyadama bishaan fooyya'aa fi oomisha midhaan dabaluu irratti hojjetu.",
    experience: 12,
    courses: ["2", "5"]
  },
  {
    id: "3",
    name: "አቶ በቀለ ወርቁ",
    specialty: "የአትክልት ምርት",
    region: "አማራ",
    pricePerSession: 120,
    languages: ["am"],
    rating: 4.7,
    bio: "በትናንሽ አርሶ አደሮች የአትክልት ምርት ስርዓት ላይ የተካነ የአትክልት እርሻ ባለሙያ።",
    experience: 10,
    courses: ["4"]
  }
];

export const onboardingSteps: OnboardingStep[] = [
  {
    id: 1,
    title: "onboardingTitle1",
    description: "onboardingDesc1"
  },
  {
    id: 2,
    title: "onboardingTitle2", 
    description: "onboardingDesc2"
  },
  {
    id: 3,
    title: "onboardingTitle3",
    description: "onboardingDesc3"
  }
];

// Mock user data
export const mockUser = {
  id: "user1",
  name: "አርሶ አደር",
  isPremium: false, // Change to true to unlock premium content
  completedCourses: ["1"],
  enrolledCourses: ["1", "4"],
  language: "am" as const
};