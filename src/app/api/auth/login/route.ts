import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { comparePassword, signSession } from "@/lib/auth";
import { authSchema } from "@/lib/validators";

export async function POST(req: Request) {
  const body = await req.json();
  const data = authSchema.parse(body);
  const user = await prisma.user.findUnique({ where: { email: data.email } });

  if (!user) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const valid = await comparePassword(data.password, user.passwordHash);
  if (!valid) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const token = signSession({ userId: user.id, email: user.email, role: user.role });
  return NextResponse.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
}
