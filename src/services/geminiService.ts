import { GoogleGenAI } from "@google/genai";
import { AspectRatio, ImageData, RetouchStyle, StyleFunctionStyle } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const fileToPart = async (file: File) => {
  return new Promise<{ inlineData: { data: string; mimeType: string } }>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = (reader.result as string).split(',')[1];
      resolve({
        inlineData: {
          data: base64,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export async function generateOrEditImage(
  prompt: string,
  images: ImageData[],
  aspectRatio: AspectRatio,
  retouchStyle: RetouchStyle = 'none',
  styleFunctionStyle: StyleFunctionStyle = 'none'
): Promise<string> {
  let finalPrompt = prompt;
  
  if (retouchStyle !== 'none') {
    finalPrompt += ` Apply retouch style: ${retouchStyle}.`;
  }
  if (styleFunctionStyle !== 'none') {
    finalPrompt += ` Apply artistic style: ${styleFunctionStyle}.`;
  }

  const parts: any[] = [{ text: finalPrompt }];
  
  for (const img of images) {
    const part = await fileToPart(img.file);
    parts.push(part);
  }

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts },
    config: {
      imageConfig: {
        aspectRatio: aspectRatio as any,
      },
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return part.inlineData.data;
    }
  }

  throw new Error("Não foi possível gerar a imagem.");
}
