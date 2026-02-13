import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getGeminiClient, GEMINI_MODEL } from "@/lib/gemini/client";
import { ANALYZE_PHOTO_PROMPT, formatPrompt } from "@/lib/gemini/prompts";
import { parseSkinDescriptionResponse } from "@/lib/gemini/parse-response";
import { skinDescriptionJsonSchema } from "@/lib/gemini/schemas";
import type { AnalyzePhotoRequest, ApiResponse } from "@/types/api";
import type { SkinDescription } from "@/types/skin";

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = (await request.json()) as AnalyzePhotoRequest;
    const { image, style, model_type } = body;

    if (!image) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Image is required" },
        { status: 400 }
      );
    }

    const genai = getGeminiClient();
    const prompt = formatPrompt(ANALYZE_PHOTO_PROMPT, { style, model_type });

    const base64Data = image.includes(",") ? image.split(",")[1] : image;
    const mimeType = image.includes("data:")
      ? image.split(";")[0].split(":")[1]
      : "image/jpeg";

    const response = await genai.models.generateContent({
      model: GEMINI_MODEL,
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType,
                data: base64Data,
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: skinDescriptionJsonSchema,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini");
    }

    const skinDescription = parseSkinDescriptionResponse(text);

    return NextResponse.json<ApiResponse<SkinDescription>>({
      success: true,
      data: skinDescription,
    });
  } catch (error) {
    console.error("Analyze photo error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: error instanceof Error ? error.message : "Failed to analyze photo" },
      { status: 500 }
    );
  }
}
