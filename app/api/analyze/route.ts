import { NextRequest, NextResponse } from "next/server";
import { callGrokVision } from "@/lib/grok";
import { buildSystemPrompt, USER_INSTRUCTION } from "@/lib/prompt";
import { EMPTY_PROFILE, type Profile } from "@/lib/profile";
import type { Contact } from "@/lib/contacts";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const image: string | undefined = body?.image;
    const profile: Profile = { ...EMPTY_PROFILE, ...(body?.profile ?? {}) };
    const contact: Contact | null = body?.contact ?? null;

    if (!image || !image.startsWith("data:image/")) {
      return NextResponse.json(
        { error: "Image manquante ou invalide." },
        { status: 400 }
      );
    }

    const systemPrompt = buildSystemPrompt(profile, contact);
    const result = await callGrokVision(systemPrompt, USER_INSTRUCTION, image);

    return NextResponse.json(result);
  } catch (e: any) {
    console.error("[analyze]", e?.message ?? e);
    return NextResponse.json(
      { error: e?.message ?? "Erreur serveur" },
      { status: 500 }
    );
  }
}
