import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { withDb } from "../../../lib/server/db";
import { view } from "../../../lib/server/engine";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const token = cookies().get("fc_session")?.value || "";
  const result = await withDb((db) => ({ write: false, value: view(db, token) }));
  return NextResponse.json(result.value);
}
