import { getDatabase } from "@/shared/infrastructure/mongodb";

const headers = {
  "Cache-Control": "no-store",
};

export async function GET(): Promise<Response> {
  try {
    const db = await getDatabase();
    await db.command({ ping: 1 });
    return Response.json({ status: "ok" }, { status: 200, headers });
  } catch {
    return Response.json({ status: "unavailable" }, { status: 503, headers });
  }
}
