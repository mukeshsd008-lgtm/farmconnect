import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { withDb } from "../../../lib/server/db";
import { handle, view } from "../../../lib/server/engine";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request) {
  const token = cookies().get("fc_session")?.value || "";
  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }
  const result = await withDb((db) => {
    const out = handle(db, String(body.type || ""), body.payload || {}, token);
    if (!out.error) {
      const viewToken = out.clearSession ? "" : out.sessionToken || token;
      out.value = { state: view(db, viewToken) };
    }
    return out;
  });
  if (result.error) {
    return NextResponse.json({ error: result.error }, { status: result.status || 400 });
  }
  const response = NextResponse.json(result.value);
  if (result.clearSession) {
    response.cookies.set("fc_session", "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
  } else if (result.sessionToken) {
    response.cookies.set("fc_session", result.sessionToken, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }
  return response;
}
