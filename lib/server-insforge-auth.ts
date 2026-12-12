import { NextResponse } from "next/server";
import { createClient, type UserSchema } from "@insforge/sdk";

const INSFORGE_BASE_URL = process.env.NEXT_PUBLIC_INSFORGE_BASE_URL;
const INSFORGE_ANON_KEY = process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY;

function getInsforgeConfig() {
  if (!INSFORGE_BASE_URL || !INSFORGE_ANON_KEY) {
    return null;
  }

  return {
    anonKey: INSFORGE_ANON_KEY,
    baseUrl: INSFORGE_BASE_URL,
  };
}

export function getBearerTokenFromRequest(request: Request) {
  const authorization = request.headers.get("authorization")?.trim();

  if (!authorization?.toLowerCase().startsWith("bearer ")) {
    return null;
  }

  const token = authorization.slice("bearer ".length).trim();
  return token || null;
}

export function authErrorResponse(error: unknown) {
  if (!(error instanceof Error) || error.message !== "Unauthorized") {
    return null;
  }

  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export function forbiddenUserResponse() {
  return NextResponse.json(
    { error: "Authenticated user does not match this request." },
    { status: 403 },
  );
}

export function sameAuthenticatedUser(user: UserSchema, requestedUserId: string | null | undefined) {
  return Boolean(requestedUserId) && requestedUserId === user.id;
}

export async function getAuthenticatedInsforgeUser(request: Request): Promise<UserSchema | null> {
  const accessToken = getBearerTokenFromRequest(request);
  const config = getInsforgeConfig();

  if (!config || !accessToken || accessToken === "demo-token") {
    return null;
  }

  const client = createClient({
    ...config,
    accessToken,
  });
  const { data, error } = await client.auth.getCurrentUser();

  if (error || !data.user) {
    return null;
  }

  return data.user;
}

export async function requireAuthenticatedInsforgeUser(request: Request) {
  const user = await getAuthenticatedInsforgeUser(request);

  if (!user) {
    throw new Error("Unauthorized");
  }

  return user;
}

