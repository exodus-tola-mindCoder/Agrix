import { Language } from "@/constants/Translations";
import { AddisAIResponse, ConversationHistoryItem } from "@/types";

const API_KEY = process.env.EXPO_PUBLIC_ADDIS_AI_API_KEY;
const API_ENDPOINT = "https://api.addisassistant.com/api/v1";
const TTS_ENDPOINT = "https://api.addis-ai.com/v1/audio/speech";
const STT_ENDPOINT = "https://api.addisassistant.com/api/v2/stt";

// Add detailed logging to debug API requests and responses
export const generateChatResponse = async (
  prompt: string,
  language: Language,
  conversationHistory: ConversationHistoryItem[],
): Promise<AddisAIResponse> => {
  try {
    console.log("Sending request to Addis AI API:", {
      endpoint: `${API_ENDPOINT}/chat_generate`,
      apiKey: API_KEY,
      requestBody: {
        prompt,
        target_language: language,
        conversation_history: conversationHistory,
        generation_config: { temperature: 0.7 },
      },
    });

    const response = await fetch(`${API_ENDPOINT}/chat_generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": API_KEY,
      },
      body: JSON.stringify({
        prompt,
        target_language: language,
        conversation_history: conversationHistory,
        generation_config: { temperature: 0.7 },
      }),
    });

    console.log("Response status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Error response from Addis AI API:", errorText);
      throw new Error(`API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log("Response data from Addis AI API:", data);

    // Handle empty or missing response_text
    if (!data.data || !data.data.response_text) {
      return {
        response_text:
          "Sorry, I couldn't generate a response. Please try again.",
        error: {
          message: "Empty response from API",
        },
      };
    }

    // Return the response_text at the top level for UI compatibility
    return {
      response_text: data.data.response_text,
      finish_reason: data.data.finish_reason,
      modelVersion: data.data.modelVersion,
      usage_metadata: data.data.usage_metadata,
      error: undefined,
    };
  } catch (error) {
    console.error("Error calling Addis AI API:", error);
    return {
      response_text:
        "Sorry, I had trouble connecting to the network. Please check your connection and try again.",
      error: {
        message: error instanceof Error ? error.message : "Unknown error",
      },
    };
  }
};

export const transcribeAudio = async (
  audioUri: string,
  language: Language,
): Promise<string> => {
  return new Promise((resolve, reject) => {
    try {
      console.log("Sending transcription request to Addis AI API:", {
        endpoint: STT_ENDPOINT,
        apiKey: API_KEY,
        audioUri,
        language,
      });

      const xhr = new XMLHttpRequest();
      
      xhr.onload = () => {
        console.log("Response status:", xhr.status);
        console.log("Response text:", xhr.responseText);
        
        if (xhr.status === 200) {
          try {
            const data = JSON.parse(xhr.responseText);
            console.log("Transcription response data:", data);
            
            if (!data.data || !data.data.transcription) {
              console.warn("No transcription text in response:", data);
              resolve("");
            } else {
              console.log("Transcription:", data.data.transcription);
              resolve(data.data.transcription);
            }
          } catch (parseError) {
            console.error("Error parsing response:", parseError);
            reject(new Error("Failed to parse transcription response"));
          }
        } else {
          console.error("Transcription API error:", xhr.responseText);
          reject(new Error(`Transcription failed: ${xhr.status} - ${xhr.responseText}`));
        }
      };
      
      xhr.onerror = () => {
        console.error("Network error during transcription");
        reject(new Error("Network error during transcription"));
      };
      
      xhr.open("POST", STT_ENDPOINT);
      xhr.setRequestHeader("x-api-key", API_KEY || "");
      
      const formData = new FormData();
      
      // Add audio file
      formData.append("audio", {
        uri: audioUri,
        type: "audio/m4a",
        name: "recording.m4a",
      } as any);
      
      // Add request_data as stringified JSON
      formData.append("request_data", JSON.stringify({
        language_code: language,
      }));
      
      console.log("Sending FormData with XMLHttpRequest");
      xhr.send(formData);
      
    } catch (error) {
      console.error("Error calling transcription API:", error);
      reject(error);
    }
  });
};

export const synthesizeSpeech = async (
  text: string,
  language: Language,
): Promise<string> => {
  try {
    console.log("Sending TTS request to Addis AI API:", {
      endpoint: TTS_ENDPOINT,
      apiKey: API_KEY,
      text,
      language,
    });

    const response = await fetch(TTS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": API_KEY,
      },
      body: JSON.stringify({
        text,
        language,
      }),
    });

    console.log("Response status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("TTS API error:", errorText);
      throw new Error(`TTS failed: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log("TTS response data:", data);

    if (!data.audio_url) {
      console.warn("No audio URL in TTS response:", data);
      return "";
    }

    return data.audio_url;
  } catch (error) {
    console.error("Error calling TTS API:", error);
    throw error;
  }
};
