import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getGeminiClient, GEMINI_MODEL } from "@/lib/gemini/client";
import { GENERATE_FROM_TEXT_PROMPT, formatPrompt } from "@/lib/gemini/prompts";
import { parseSkinDescriptionResponse } from "@/lib/gemini/parse-response";
import { skinDescriptionJsonSchema } from "@/lib/gemini/schemas";
import type { GenerateSkinRequest, ApiResponse } from "@/types/api";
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

    const body = (await request.json()) as GenerateSkinRequest;
    const { prompt, style, model_type } = body;

    if (!prompt || prompt.length < 3) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Prompt must be at least 3 characters" },
        { status: 400 }
      );
    }

    const genai = getGeminiClient();
    const formattedPrompt = formatPrompt(GENERATE_FROM_TEXT_PROMPT, {
      prompt,
      style,
      model_type,
    });

    const response = await genai.models.generateContent({
      model: GEMINI_MODEL,
      contents: formattedPrompt,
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
    console.error("Generate skin error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: error instanceof Error ? error.message : "Failed to generate skin" },
      { status: 500 }
    );
  }
}
