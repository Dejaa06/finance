import { deleteSession } from "@/lib/auth-session";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    await deleteSession();
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: true });
  }
}
