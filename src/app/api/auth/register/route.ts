import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { hashPassword, signSession } from "@/lib/auth";
import { authSchema } from "@/lib/validators";

export async function POST(req: Request) {
  const body = await req.json();
  const data = authSchema.parse(body);
  const existing = await prisma.user.findUnique({ where: { email: data.email } });

  if (existing) {
    return NextResponse.json({ error: "User already exists" }, { status: 409 });
  }

  const user = await prisma.user.create({
    data: {
      email: data.email,
      name: data.name,
      passwordHash: await hashPassword(data.password),
    },
  });

  const token = signSession({ userId: user.id, email: user.email, role: user.role });
  return NextResponse.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
}
