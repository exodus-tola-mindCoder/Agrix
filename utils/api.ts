import { Language } from "@/constants/Translations";
import { AddisAIResponse, ConversationHistoryItem } from "@/types";

const API_KEY = process.env.EXPO_PUBLIC_ADDIS_AI_API_KEY;
const CHAT_ENDPOINT = "https://api.addisassistant.com/api/v1/chat_generate";
const STT_ENDPOINT = "https://api.addisassistant.com/api/v2/stt";
const TTS_ENDPOINT = "https://api.addisassistant.com/api/v2/tts";

/**
 * 1. CHAT GENERATION
 */
export const generateChatResponse = async (
  prompt: string,
  language: Language,
  conversationHistory: ConversationHistoryItem[],
): Promise<AddisAIResponse> => {
  try {
    const response = await fetch(CHAT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY || "", // Using lowercase as per documentation
      },
      body: JSON.stringify({
        prompt,
        target_language: language,
        conversation_history: conversationHistory,
        generation_config: { temperature: 0.7 },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Chat API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();

    if (!data.data || !data.data.response_text) {
      return {
        response_text: "Sorry, I couldn't generate a response. Please try again.",
        error: { message: "Empty response from API" },
      };
    }

    return {
      response_text: data.data.response_text,
      finish_reason: data.data.finish_reason,
      modelVersion: data.data.modelVersion,
      usage_metadata: data.data.usage_metadata,
      error: undefined,
    };
  } catch (error) {
    console.error("Chat API Error:", error);
    return {
      response_text: "Network error. Please check your connection.",
      error: { message: error instanceof Error ? error.message : "Unknown error" },
    };
  }
};

/**
 * 2. SPEECH TO TEXT (Transcription)
 * NOTE: This currently doesn't work due to React Native FormData limitations
 * The API requires both an audio file AND a request_data JSON field,
 * but React Native's FormData cannot send both properly.
 */
export const transcribeAudio = async (
  audioUri: string,
  language: string,
): Promise<string> => {
  try {
    let langCode = "am";
    const lowerLang = language.toLowerCase();
    
    if (lowerLang.includes("am")) {
      langCode = "am";
    } else if (lowerLang.includes("or") || lowerLang.includes("om")) {
      langCode = "om";
    }

    const formData = new FormData();
    
    // Note: For Android/iOS, the URI usually needs 'file://' prefix
    formData.append("audio", {
      uri: audioUri.startsWith('file://') ? audioUri : `file://${audioUri}`,
      name: "recording.m4a",
      type: "audio/m4a",
    } as any);
    
    formData.append("request_data", JSON.stringify({ language_code: langCode }));

    const response = await fetch(STT_ENDPOINT, {
      method: "POST",
      headers: {
        "x-api-key": API_KEY || "",
        // CRITICAL: Do NOT set "Content-Type". 
        // fetch will automatically set it to 'multipart/form-data; boundary=...'
      },
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `Server responded with ${response.status}`);
    }

    if (data.status === "success") {
      return data.data.transcription;
    } else {
      throw new Error(data.error?.message || "Transcription failed");
    }
  } catch (error: any) {
    console.error("Error in transcribeAudio:", error);
    throw error;
  }
};

/**
 * 3. TEXT TO SPEECH (Synthesis)
 */
export const synthesizeSpeech = async (
  text: string,
  language: Language,
): Promise<string> => {
  try {
    const response = await fetch(TTS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY || "",
      },
      body: JSON.stringify({
        text,
        language_code: language,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`TTS API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();

    if (data.status === "success" && data.data?.audio_url) {
      return data.data.audio_url;
    } else if (data.audio_url) {
      return data.audio_url;
    }

    console.warn("No audio URL in TTS response:", data);
    return "";
  } catch (error) {
    console.error("Error in synthesizeSpeech:", error);
    throw error;
  }
};

/**
 * 4. DISEASE DETECTION (Image Analysis)
 */
export interface DiseaseDetectionResult {
  disease_name: string;
  confidence: number;
  description: string;
  treatment: string;
}

export const detectDisease = async (
  imageUri: string,
): Promise<DiseaseDetectionResult> => {
  try {
    const DISEASE_DETECTION_ENDPOINT = `${process.env.EXPO_PUBLIC_API_BASE_URL || "https://api.addisassistant.com"}/api/disease-detection`;
    
    console.log("Sending disease detection request");

    const formData = new FormData();
    formData.append("image", {
      uri: imageUri,
      name: "crop_image.jpg",
      type: "image/jpeg",
    } as any);

    const response = await fetch(DISEASE_DETECTION_ENDPOINT, {
      method: "POST",
      headers: {
        "x-api-key": API_KEY || "",
      },
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Disease detection failed: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log("Disease detection response:", data);

    return data;
  } catch (error) {
    console.error("Error in detectDisease:", error);
    throw error;
  }
};