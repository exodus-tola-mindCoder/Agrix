export type Language = "am" | "om";

type TranslationKey =
  | "welcome"
  | "continueButton"
  | "selectLanguage"
  | "amharic"
  | "afaanOromo"
  | "whatToKnow"
  | "askByVoice"
  | "askByText"
  | "settings"
  | "home"
  | "voice"
  | "about"
  | "appDescription"
  | "switchLanguage"
  | "sendMessage"
  | "enterQuestion"
  | "recording"
  | "tapToSpeak"
  | "processingAudio"
  | "typeHere"
  | "history"
  | "clearHistory"
  | "aiThinking"
  | "welcomeToAgriX"
  | "appTitle"
  | "welcomeDescription"
  | "errorOccurred"
  | "diseaseDetection"
  | "takePhoto"
  | "uploadFromGallery"
  | "analyzing"
  | "diseaseName"
  | "confidence"
  | "description"
  | "treatment"
  | "playAudio"
  | "askMoreQuestions"
  | "analyzeAnother"
  | "noImageSelected"
  | "permissionDenied"
  | "cameraPermissionRequired"
  | "galleryPermissionRequired"
  | "agriLearn"
  | "courses"
  | "mentors"
  | "freeCourse"
  | "premiumCourse"
  | "locked"
  | "unlock"
  | "duration"
  | "watchVideo"
  | "listenAudio"
  | "readArticle"
  | "bookMentor"
  | "pricePerSession"
  | "specialty"
  | "region"
  | "languages"
  | "onboardingTitle1"
  | "onboardingDesc1"
  | "onboardingTitle2"
  | "onboardingDesc2"
  | "onboardingTitle3"
  | "onboardingDesc3"
  | "skip"
  | "next"
  | "getStarted"
  | "agriLearnSubtitle"
  | "completed"
  | "upgrade"
  | "courseDetails"
  | "minutes"
  | "premium"
  | "upgradeToAccess"
  | "enrollRequired"
  | "enrollFirst"
  | "comingSoon"
  | "playbackImplemented"
  | "enrollInCourse"
  | "video"
  | "audio"
  | "article"
  | "playVideo"
  | "playAudio"
  | "enrolled"
  | "available"
  | "yourProgress"
  | "perSession"
  | "free"
  | "premiumContent"
  | "accessAllCourses"
  | "upgradeNow";

type TranslationsType = {
  [key in Language]: {
    [key in TranslationKey]: string;
  };
};

export const Translations: TranslationsType = {
  am: {
    welcome: "እንኳን ደህና መጡ",
    continueButton: "ይቀጥሉ",
    selectLanguage: "ቋንቋ ይምረጡ",
    amharic: "አማርኛ",
    afaanOromo: "አፋን ኦሮሞ",
    whatToKnow: "ዛሬ ምን ማወቅ ይፈልጋሉ?",
    askByVoice: "በድምፅ ይጠይቁ",
    askByText: "በጽሁፍ ይጠይቁ",
    settings: "ቅንብሮች",
    home: "መነሻ",
    voice: "ድምፅ",
    about: "ስለ አግሪኤክስ",
    appDescription: "አግሪኤክስ ለኢትዮጵያ አርሶ አደሮች የሚያገለግል ስማርት የግብርና መሳሪያ ነው።",
    switchLanguage: "ቋንቋ ይቀይሩ",
    sendMessage: "ላክ",
    enterQuestion: "ጥያቄዎን ያስገቡ",
    recording: "በመቅዳት ላይ...",
    tapToSpeak: "ለመናገር ይንኩ",
    processingAudio: "ድምፅን በማስተናገድ ላይ...",
    typeHere: "እዚህ ይጻፉ",
    history: "የጥያቄ ታሪክ",
    clearHistory: "ታሪክን አጽዳ",
    aiThinking: "አግሪቮይስ በማሰብ ላይ...",
    welcomeToAgriX: "ወደ አግሪኤክስ እንኳን በደህና መጡ",
    appTitle: "አግሪኤክስ",
    welcomeDescription:
      "የአግሪኤክስ የድምፅ ረዳት የግብርና መረጃዎችን በአማርኛ እና በአፋን ኦሮሞ ቋንቋዎች ይሰጣል።",
    errorOccurred: "ስህተት ተከስቷል",
    diseaseDetection: "የበሽታ ምርመራ",
    takePhoto: "ፎቶ ያንሱ",
    uploadFromGallery: "ከማከማቻ ይምረጡ",
    analyzing: "በመተንተን ላይ...",
    diseaseName: "የበሽታ ስም",
    confidence: "እምነት",
    description: "መግለጫ",
    treatment: "ህክምና",
    playAudio: "ድምፅ አጫውት",
    askMoreQuestions: "ተጨማሪ ጥያቄዎች",
    analyzeAnother: "ሌላ ምስል ይተንትኑ",
    noImageSelected: "ምንም ምስል አልተመረጠም",
    permissionDenied: "ፈቃድ ተከልክሏል",
    cameraPermissionRequired: "የካሜራ ፈቃድ ያስፈልጋል",
    galleryPermissionRequired: "የማከማቻ ፈቃድ ያስፈልጋል",
    agriLearn: "አግሪ ትምህርት",
    courses: "ኮርሶች",
    mentors: "አማካሪዎች",
    freeCourse: "ነፃ ኮርስ",
    premiumCourse: "ፕሪሚየም ኮርስ",
    locked: "ተቆልፏል",
    unlock: "ክፈት",
    duration: "ጊዜ",
    watchVideo: "ቪዲዮ ይመልከቱ",
    listenAudio: "ድምፅ ያዳምጡ",
    readArticle: "ጽሁፍ ያንብቡ",
    bookMentor: "አማካሪ ይመዝግቡ",
    pricePerSession: "በአንድ ክፍለ ጊዜ ዋጋ",
    specialty: "ልዩ ችሎታ",
    region: "ክልል",
    languages: "ቋንቋዎች",
    onboardingTitle1: "ወደ አግሪኤክስ እንኳን በደህና መጡ",
    onboardingDesc1: "የእርስዎ ስማርት የግብርና ረዳት",
    onboardingTitle2: "AI ቻት ይጠቀሙ",
    onboardingDesc2: "በድምፅ ወይም በጽሁፍ ጥያቄዎችን ይጠይቁ",
    onboardingTitle3: "በሽታ ይለዩ",
    onboardingDesc3: "የሰብል ምስሎችን ይላኩ እና ወዲያውኑ ትንተና ያግኙ",
    skip: "ዝለል",
    next: "ቀጣይ",
    getStarted: "ይጀምሩ",
    agriLearnSubtitle: "ዘመናዊ የግብርና ዘዴዎችን ይማሩ",
    completed: "ተጠናቅቋል",
    upgrade: "ደረጃ ከፍ ማድረግ",
    courseDetails: "የኮርስ ዝርዝሮች",
    minutes: "ደቂቃዎች",
    premium: "ፕሪሚየም",
    upgradeToAccess: "ይህንን ይዘት ለማግኘት ፕሪሚየም ደረጃ ይሻሻሉ",
    enrollRequired: "መመዝገብ ያስፈልጋል",
    enrollFirst: "እባክዎ በዚህ ኮርስ ውስጥ መጀመሪያ ይመዝገቡ",
    comingSoon: "በቅርቡ",
    playbackImplemented: "ማጫወት ተግባራዊ ይሆናል",
    enrollInCourse: "በኮርስ ውስጥ ይመዝገቡ",
    video: "ቪዲዮ",
    audio: "ድምፅ",
    article: "ጽሁፍ",
    playVideo: "ቪዲዮ አጫውት",
    playAudio: "ድምፅ አጫውት",
    enrolled: "የተመዘገቡ",
    available: "የሚገኙ",
    yourProgress: "የእርስዎ እድገት",
    perSession: "በአንድ ክፍለ ጊዜ",
    free: "ነፃ",
    premiumContent: "ፕሪሚየም ይዘት",
    accessAllCourses: "ሁሉንም ኮርሶች፣ ባለሙያ አማካሪዎች እና ልዩ ይዘቶች ይድረሱ",
    upgradeNow: "አሁን ደረጃ ከፍ ያድርጉ",
  },
  om: {
    welcome: "Baga nagaan dhuftan",
    continueButton: "Itti fufi",
    selectLanguage: "Afaan filadhu",
    amharic: "Amaariffaa",
    afaanOromo: "Afaan Oromoo",
    whatToKnow: "Har'a maal beekuu barbaadda?",
    askByVoice: "Sagaleen gaafadhu",
    askByText: "Barreeffamaan gaafadhu",
    settings: "Qindeessituu",
    home: "Jalqaba",
    voice: "Sagalee",
    about: "Waa'ee AgriX",
    appDescription:
      "AgriX meeshaa qonnaa smart ta'e kan qonnaan bultoota Itoophiyaatiif tajaajilu dha.",
    switchLanguage: "Afaan jijjiiri",
    sendMessage: "Ergi",
    enterQuestion: "Gaaffii kee galchi",
    recording: "Waraabuu...",
    tapToSpeak: "Dubbachuuf tuqi",
    processingAudio: "Sagalee qindeessuu...",
    typeHere: "Asiitti barreessi",
    history: "Seenaa gaaffii",
    clearHistory: "Seenaa qulqulleessi",
    aiThinking: "AgriVoice yaadaa jira...",
    welcomeToAgriX: "Baga nagaan gara AgriX dhuftan",
    appTitle: "AgriX",
    welcomeDescription:
      "Gargaaraan sagalee AgriX odeeffannoo qonnaa Amaariffaatii fi Afaan Oromootiin kenna.",
    errorOccurred: "Rakkoon mudateera",
    diseaseDetection: "Qorannoo Dhukkuba",
    takePhoto: "Suuraa kaasi",
    uploadFromGallery: "Kuusaa irraa filadhu",
    analyzing: "Xiinxalaa jira...",
    diseaseName: "Maqaa Dhukkubaa",
    confidence: "Amanamummaa",
    description: "Ibsa",
    treatment: "Yaalii",
    playAudio: "Sagalee taphachisi",
    askMoreQuestions: "Gaaffilee dabalataa",
    analyzeAnother: "Suuraa biraa xiinxali",
    noImageSelected: "Suuraan hin filatamne",
    permissionDenied: "Hayyamni dhorkameera",
    cameraPermissionRequired: "Hayyama kaameraa barbaachisa",
    galleryPermissionRequired: "Hayyama kuusaa barbaachisa",
    agriLearn: "AgriLearn",
    courses: "Koorsii",
    mentors: "Gorsituu",
    freeCourse: "Koorsii bilisaa",
    premiumCourse: "Koorsii premium",
    locked: "Cufameera",
    unlock: "Bani",
    duration: "Yeroo",
    watchVideo: "Viidiyoo ilaali",
    listenAudio: "Sagalee dhaggeeffadhu",
    readArticle: "Barreeffama dubbisi",
    bookMentor: "Gorsituu galmeessi",
    pricePerSession: "Gatii tokkoo tokkoo yeroo",
    specialty: "Ogummaa addaa",
    region: "Naannoo",
    languages: "Afaanota",
    onboardingTitle1: "Baga nagaan gara AgriX dhuftan",
    onboardingDesc1: "Gargaaraan qonnaa smart keessan",
    onboardingTitle2: "AI Chat fayyadamaa",
    onboardingDesc2: "Sagalee ykn barreeffamaan gaaffii gaafadhaa",
    onboardingTitle3: "Dhukkuba adda baasaa",
    onboardingDesc3: "Suuraa midhaan ergaatii xiinxala battalumatti argadhaa",
    skip: "Utaali",
    next: "Itti aansu",
    getStarted: "Jalqabi",
    agriLearnSubtitle: "Mala qonnaa ammayyaa barbaadaa",
    completed: "Xumurameera",
    upgrade: "Ol ka'uu",
    courseDetails: "Bal'ina Koorsii",
    minutes: "daqiiqaa",
    premium: "Premium",
    upgradeToAccess: "Qabiyyee kana argachuuf premium ol ka'aa",
    enrollRequired: "Galmee'uun barbaachisa",
    enrollFirst: "Maaloo koorsii kana keessatti jalqaba galmaa'aa",
    comingSoon: "Dhiyootti",
    playbackImplemented: "Taphachuun hojiirra ni oola",
    enrollInCourse: "Koorsii keessatti galmaa'aa",
    video: "Viidiyoo",
    audio: "Sagalee",
    article: "Barreeffama",
    playVideo: "Viidiyoo taphachisi",
    playAudio: "Sagalee taphachisi",
    enrolled: "Galmaa'an",
    available: "Jiran",
    yourProgress: "Adeemsa Keessan",
    perSession: "Tokkoo tokkoo yeroo",
    free: "Bilisaa",
    premiumContent: "Qabiyyee Premium",
    accessAllCourses: "Koorsii hunda, gorsituu ogeeyyii fi qabiyyee addaa argadhaa",
    upgradeNow: "Amma ol ka'aa",
  },
};

export const getTranslation = (
  language: Language,
  key: TranslationKey,
): string => {
  return Translations[language][key];
};
