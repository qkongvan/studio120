
import { GoogleGenAI } from "@google/genai";
import { decryptKey } from "../utils/crypto";

const TEXT_STORAGE_KEY = 'koc_studio_text_api_keys';
const IMAGE_STORAGE_KEY = 'koc_studio_image_api_keys';

export const getStoredKeys = (type: 'text' | 'image' = 'text'): string[] => {
  const storageKey = type === 'text' ? TEXT_STORAGE_KEY : IMAGE_STORAGE_KEY;
  const saved = localStorage.getItem(storageKey);
  if (!saved) return [];
  return saved.split('\n').map(k => k.trim()).filter(k => k.length > 0);
};

export const saveStoredKeys = (keysString: string, type: 'text' | 'image' = 'text') => {
  const storageKey = type === 'text' ? TEXT_STORAGE_KEY : IMAGE_STORAGE_KEY;
  localStorage.setItem(storageKey, keysString);
};

export const callWithRetry = async (fn: () => Promise<any>, retries = 2, delay = 4000) => {
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (e: any) {
      if (e.message?.includes("429") && i < retries) {
        console.warn(`Quota exceeded, retrying in ${delay}ms...`);
        await new Promise(r => setTimeout(r, delay));
        continue;
      }
      throw e;
    }
  }
};

export const getAiClient = (type: 'text' | 'image' = 'text'): GoogleGenAI => {
  const keys = getStoredKeys(type);
  
  if (keys.length === 0) {
    // Fallback về process.env.API_KEY nếu không có key thủ công
    return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  // Luôn sử dụng API key 01 (index 0) cho văn bản và API key 02 (index 1) cho hình ảnh
  let targetIndex = type === 'text' ? 0 : 1;
  
  // Đảm bảo index không vượt quá số lượng key hiện có
  if (targetIndex >= keys.length) {
    targetIndex = 0;
  }

  // Giải mã key trước khi sử dụng (nếu nó được mã hóa)
  const apiKey = decryptKey(keys[targetIndex]);

  console.debug(`Using FIXED ${type.toUpperCase()} API Key #${targetIndex + 1} of ${keys.length} (Decrypted: ${apiKey.startsWith('AIza')})`);
  return new GoogleGenAI({ apiKey });
};

export const getSpecificAiClient = (index: number, type: 'text' | 'image' = 'text'): GoogleGenAI => {
  const keys = getStoredKeys(type);
  if (keys.length === 0) {
    return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }
  
  const targetIndex = Math.min(Math.max(0, index), keys.length - 1);
  const apiKey = decryptKey(keys[targetIndex]);
  
  console.debug(`Using SPECIFIC ${type.toUpperCase()} API Key #${targetIndex + 1} of ${keys.length}`);
  return new GoogleGenAI({ apiKey });
};
