import { NextResponse } from "next/server";

import { askGrokGuide, isGuideTurnList } from "@/lib/grok-guide";
import { authErrorResponse, requireAuthenticatedInsforgeUser } from "@/lib/server-insforge-auth";

const GUIDE_LIMIT = 30;
const GUIDE_WINDOW_MS = 60 * 60 * 1000;
const guideUsage = new Map<string, { count: number; resetAt: number }>();

function allowGuideRequest(userId: string) {
  const now = Date.now();
  const current = guideUsage.get(userId);

  if (!current || current.resetAt <= now) {
    guideUsage.set(userId, { count: 1, resetAt: now + GUIDE_WINDOW_MS });
    return true;
  }

  if (current.count >= GUIDE_LIMIT) {
    return false;
  }

  current.count += 1;
  return true;
}

export async function POST(request: Request) {
  try {
    const user = await requireAuthenticatedInsforgeUser(request);

    if (!allowGuideRequest(user.id)) {
      return NextResponse.json(
        { error: "The guide is resting. Try again in a little while." },
        { status: 429 },
      );
    }

    const body = (await request.json()) as { messages?: unknown };

    if (!isGuideTurnList(body.messages) || body.messages.at(-1)?.role !== "user") {
      return NextResponse.json(
        { error: "Send a short conversation that ends with your question." },
        { status: 400 },
      );
    }

    const reply = await askGrokGuide(body.messages);
    return NextResponse.json(reply);
  } catch (error) {
    const unauthorized = authErrorResponse(error);
    if (unauthorized) {
      return unauthorized;
    }

    console.error("Omni Guide request failed:", error);
    const message = error instanceof Error ? error.message : "Unable to reach Grok.";
    return NextResponse.json(
      { error: message },
      { status: message === "Missing XAI_API_KEY." ? 500 : 502 },
    );
  }
}
