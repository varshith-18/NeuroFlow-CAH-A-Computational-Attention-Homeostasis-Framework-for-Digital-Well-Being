import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { onboardingSchema } from "@/lib/validators";
import { generateWellnessPlan } from "@/lib/recommendations";

export async function POST(req: Request) {
  const body = await req.json();
  const data = onboardingSchema.parse(body);
  const profile = generateWellnessPlan(data);

  const user = await prisma.user.findFirst({ orderBy: { createdAt: "desc" } });
  if (!user) {
    return NextResponse.json({ error: "No user available for onboarding seed" }, { status: 404 });
  }

  const saved = await prisma.onboardingProfile.upsert({
    where: { userId: user.id },
    update: {
      ...data,
      assessmentScore: Math.max(0, 100 - profile.switchingPenalty),
      planSummary: profile.plan.join(" "),
    },
    create: {
      userId: user.id,
      ...data,
      assessmentScore: Math.max(0, 100 - profile.switchingPenalty),
      planSummary: profile.plan.join(" "),
    },
  });

  return NextResponse.json({ saved, profile });
}
