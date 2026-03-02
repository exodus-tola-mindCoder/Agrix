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
  | "errorOccurred";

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
  },
};

export const getTranslation = (
  language: Language,
  key: TranslationKey,
): string => {
  return Translations[language][key];
};
