import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { NextRequest } from "next/server";
import { authSchema } from "@/lib/validators";

const JWT_SECRET = process.env.JWT_SECRET || "neuroflow-dev-secret";

export function signSession(payload: { userId: string; email: string; role?: string }) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifySession(token: string) {
  return jwt.verify(token, JWT_SECRET) as { userId: string; email: string; role?: string };
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function comparePassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export function parseAuthRequest(body: unknown) {
  return authSchema.parse(body);
}

export function getBearerToken(req: NextRequest) {
  const header = req.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) return null;
  return header.slice(7);
}
