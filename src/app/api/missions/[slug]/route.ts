import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const { data: mission, error } = await supabase
      .from("missions")
      .select("*")
      .eq("slug", slug)
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data: mission });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const body = await request.json();
    const { message, media_url, hint, question, stage } = body;
    const { slug } = await params;

    // Validate that the slug exists
    const validSlugs = ["angel", "felis", "alda", "nanda", "valen", "velen"];
    if (!validSlugs.includes(slug)) {
      return NextResponse.json(
        { success: false, error: "Invalid friend slug" },
        { status: 400 }
      );
    }

    // Validate stage if provided
    if (stage && !["quiz", "letter", "completed"].includes(stage)) {
      return NextResponse.json(
        { success: false, error: "Invalid stage value" },
        { status: 400 }
      );
    }

    const updateData: Record<string, unknown> = {};
    if (message !== undefined) updateData.message = message;
    if (media_url !== undefined) updateData.media_url = media_url;
    if (hint !== undefined) updateData.hint = hint;
    if (question !== undefined) updateData.question = question;
    if (stage !== undefined) updateData.stage = stage;

    const { data: mission, error } = await supabase
      .from("missions")
      .update(updateData)
      .eq("slug", slug)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data: mission });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}

// Alias PUT to PATCH for consistency
export const PUT = PATCH;
