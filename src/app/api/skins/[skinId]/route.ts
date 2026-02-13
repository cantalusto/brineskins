import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { ApiResponse } from "@/types/api";

// GET /api/skins/[skinId]
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ skinId: string }> }
) {
  try {
    const { skinId } = await params;
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from("skins")
      .select("*")
      .eq("id", skinId)
      .single();

    if (error || !data) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Skin not found" },
        { status: 404 }
      );
    }

    return NextResponse.json<ApiResponse>({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Get skin error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to fetch skin" },
      { status: 500 }
    );
  }
}

// PUT /api/skins/[skinId]
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ skinId: string }> }
) {
  try {
    const { skinId } = await params;
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const updates: Record<string, unknown> = {};

    if (body.title !== undefined) updates.title = body.title;
    if (body.description !== undefined) updates.description = body.description;
    if (body.skin_data !== undefined) updates.skin_data = body.skin_data;
    if (body.is_public !== undefined) updates.is_public = body.is_public;
    if (body.tags !== undefined) updates.tags = body.tags;
    if (body.image_path !== undefined) updates.image_path = body.image_path;

    const { data, error } = await supabase
      .from("skins")
      .update(updates)
      .eq("id", skinId)
      .eq("user_id", user.id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json<ApiResponse>({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Update skin error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to update skin" },
      { status: 500 }
    );
  }
}

// DELETE /api/skins/[skinId]
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ skinId: string }> }
) {
  try {
    const { skinId } = await params;
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Delete the skin image from storage
    const { data: skin } = await supabase
      .from("skins")
      .select("image_path")
      .eq("id", skinId)
      .eq("user_id", user.id)
      .single();

    if (skin?.image_path) {
      await supabase.storage.from("skins").remove([skin.image_path]);
    }

    const { error } = await supabase
      .from("skins")
      .delete()
      .eq("id", skinId)
      .eq("user_id", user.id);

    if (error) throw error;

    return NextResponse.json<ApiResponse>({
      success: true,
    });
  } catch (error) {
    console.error("Delete skin error:", error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to delete skin" },
      { status: 500 }
    );
  }
}
