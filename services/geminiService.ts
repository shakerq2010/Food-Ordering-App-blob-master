
import { GoogleGenAI } from "@google/genai";
import type { MenuItem } from '../types';

// DO NOT an API key here. The key is sourced from the environment variable `process.env.API_KEY`.
// The environment variable must be set up in the hosting environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const getMealRecommendation = async (prompt: string, menu: MenuItem[]): Promise<string> => {
  if (!prompt) {
    return "الرجاء إدخال تفضيلاتك للحصول على توصية.";
  }

  const menuText = menu.map(item => `- ${item.name}: ${item.description} (${item.price} ريال)`).join('\n');

  const fullPrompt = `
    أنت مساعد ذكي في مطعم. بناءً على قائمة الطعام التالية وتفضيلات الزبون، قم بتقديم توصية طبق واحد أو طبقين.
    اذكر اسم الطبق الموصى به ولماذا تعتقد أنه يناسب طلب الزبون.
    إذا لم يكن هناك شيء مناسب، اعتذر بلطف.
    لا تخترع أطباقاً غير موجودة في القائمة.

    قائمة الطعام:
    ${menuText}

    تفضيلات الزبون: "${prompt}"

    توصيتك:
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
      config: {
        temperature: 0.7,
        topP: 1,
        topK: 32,
        maxOutputTokens: 250,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error fetching recommendation from Gemini API:", error);
    return "عذراً، حدث خطأ أثناء محاولة الحصول على توصية. الرجاء المحاولة مرة أخرى لاحقاً.";
  }
};
