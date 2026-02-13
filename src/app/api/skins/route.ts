import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { ApiResponse } from "@/types/api";

// GET /api/skins - List skins
export async function GET(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    const { searchParams } = new URL(request.url);
    const publicOnly = searchParams.get("public") === "true";
    const search = searchParams.get("search") || "";
    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = parseInt(searchParams.get("offset") || "0");

    let query = supabase
      .from("skins")
      .select("*")
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (publicOnly) {
      query = query.eq("is_public", true);
    } else if (user) {
      query = query.eq("user_id", user.id);
    } else {
      query = query.eq("is_public", true);
    }

    if (search) {
      query = query.or(`title.ilike.%${search}%,tags.cs.{${search}}`);
    }

    const { data, error } = await query;

    if (error) throw error;

    return NextResponse.json<ApiResponse>({
      success: true,
      data: data || [],
    });
  } catch (error) {
    console.error("List skins error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to fetch skins" },
      { status: 500 }
    );
  }
}

// POST /api/skins - Create a new skin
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

    const body = await request.json();
    const { title, description, model_type, skin_data, source_type, is_public, tags } = body;

    const { data, error } = await supabase
      .from("skins")
      .insert({
        user_id: user.id,
        title: title || "Untitled Skin",
        description: description || null,
        model_type: model_type || "steve",
        skin_data: skin_data || null,
        source_type: source_type || "manual",
        is_public: is_public || false,
        tags: tags || [],
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json<ApiResponse>({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Create skin error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to create skin" },
      { status: 500 }
    );
  }
}
