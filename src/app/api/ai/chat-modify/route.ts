import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getGeminiClient, GEMINI_MODEL } from "@/lib/gemini/client";
import { CHAT_MODIFY_PROMPT, formatPrompt } from "@/lib/gemini/prompts";
import { parseChatResponse } from "@/lib/gemini/parse-response";
import { chatResponseJsonSchema } from "@/lib/gemini/schemas";
import type { ChatModifyRequest, ApiResponse } from "@/types/api";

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

    const body = (await request.json()) as ChatModifyRequest;
    const { message, skin_description, history } = body;

    if (!message) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Message is required" },
        { status: 400 }
      );
    }

    const genai = getGeminiClient();
    const formattedPrompt = formatPrompt(CHAT_MODIFY_PROMPT, {
      message,
      skin_description: JSON.stringify(skin_description, null, 2),
      history: history.map((m) => `${m.role}: ${m.content}`).join("\n"),
    });

    const response = await genai.models.generateContent({
      model: GEMINI_MODEL,
      contents: formattedPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: chatResponseJsonSchema,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini");
    }

    const chatResponse = parseChatResponse(text);

    return NextResponse.json<ApiResponse>({
      success: true,
      data: chatResponse,
    });
  } catch (error) {
    console.error("Chat modify error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: error instanceof Error ? error.message : "Failed to process chat message" },
      { status: 500 }
    );
  }
}
