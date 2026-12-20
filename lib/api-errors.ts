import { NextResponse } from "next/server";

export interface FieldIssue {
  field: string;
  message: string;
}

export function apiError(
  status: number,
  error: string,
  options?: { issues?: FieldIssue[]; headers?: HeadersInit },
) {
  return NextResponse.json(
    {
      ok: false,
      error,
      ...(options?.issues ? { issues: options.issues } : {}),
    },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        ...(options?.headers ?? {}),
      },
    },
  );
}

export async function parseJsonBody(
  request: Request,
): Promise<{ ok: true; data: unknown } | { ok: false; response: NextResponse }> {
  try {
    const data = await request.json();
    return { ok: true, data };
  } catch {
    return {
      ok: false,
      response: apiError(400, "Request body must be valid JSON."),
    };
  }
}
