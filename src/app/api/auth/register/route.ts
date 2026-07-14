import { eq } from "drizzle-orm";
import { hash } from "bcryptjs";
import { db } from "@/db";
import { users } from "@/db/schema";
import { createSession } from "@/lib/auth-session";

export const dynamic = "force-dynamic";

type RegisterPayload = { name?: string; email?: string; password?: string };

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as RegisterPayload;
    const name = payload.name?.trim() ?? "";
    const email = payload.email?.trim().toLowerCase() ?? "";
    const password = payload.password ?? "";

    if (name.length < 2) return Response.json({ error: "Укажите имя — минимум 2 символа." }, { status: 400 });
    if (!/^\S+@\S+\.\S+$/.test(email)) return Response.json({ error: "Введите корректный email." }, { status: 400 });
    if (password.length < 6) return Response.json({ error: "Пароль должен содержать минимум 6 символов." }, { status: 400 });

    const [existingUser] = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
    if (existingUser) return Response.json({ error: "Аккаунт с этим email уже существует." }, { status: 409 });

    const passwordHash = await hash(password, 12);
    const [user] = await db.insert(users).values({ name, email, passwordHash }).returning({ id: users.id, name: users.name, email: users.email });
    await createSession(user.id);

    return Response.json({ user });
  } catch {
    return Response.json({ error: "Не удалось создать аккаунт. Попробуйте ещё раз." }, { status: 500 });
  }
}
