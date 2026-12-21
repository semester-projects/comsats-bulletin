import { toNextJsHandler } from "better-auth/next-js";
import { ensureDbReady } from "@/db";
import { auth } from "@/lib/auth";

const handler = toNextJsHandler(auth);

export async function GET(request: Request) {
  await ensureDbReady();
  return handler.GET(request);
}

export async function POST(request: Request) {
  await ensureDbReady();
  return handler.POST(request);
}
