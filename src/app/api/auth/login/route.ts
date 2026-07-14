import { compare } from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { createSession } from "@/lib/auth-session";

export const dynamic = "force-dynamic";

type LoginPayload = { email?: string; password?: string };

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as LoginPayload;
    const email = payload.email?.trim().toLowerCase() ?? "";
    const password = payload.password ?? "";
    if (!email || !password) return Response.json({ error: "Введите email и пароль." }, { status: 400 });

    const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
    if (!user || !(await compare(password, user.passwordHash))) {
      return Response.json({ error: "Неверный email или пароль." }, { status: 401 });
    }

    await createSession(user.id);
    return Response.json({ user: { id: user.id, name: user.name, email: user.email } });
  } catch {
    return Response.json({ error: "Не удалось выполнить вход. Попробуйте ещё раз." }, { status: 500 });
  }
}
