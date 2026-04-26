import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { switchingPenaltyMetricSchema } from "@/lib/validators";
import { calculateSwitchingPenaltyBurden } from "@/lib/research";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json({ error: "userId is required" }, { status: 400 });
  }

  const metrics = await prisma.switchingPenaltyMetric.findMany({
    where: { userId },
    orderBy: { timestamp: "asc" },
  });

  return NextResponse.json({
    metrics,
    trend: metrics.map((metric) => ({
      timestamp: metric.timestamp,
      spbi: metric.spbi,
      burden: calculateSwitchingPenaltyBurden({
        interruptions: metric.interruptions,
        refocusCost: metric.refocusCost,
        cognitiveLoad: metric.cognitiveLoad,
      }).burdenLabel,
    })),
  });
}

export async function POST(req: Request) {
  const body = await req.json();
  const data = switchingPenaltyMetricSchema.parse(body);
  const calculated = calculateSwitchingPenaltyBurden({
    interruptions: data.interruptions,
    refocusCost: data.refocusCost,
    cognitiveLoad: data.cognitiveLoad,
  });

  const saved = await prisma.switchingPenaltyMetric.create({
    data: {
      userId: data.userId,
      interruptions: data.interruptions,
      refocusCost: data.refocusCost,
      cognitiveLoad: data.cognitiveLoad,
      spbi: data.spbi ?? calculated.spbi,
      timestamp: data.timestamp ?? new Date(),
    },
  });

  return NextResponse.json(saved);
}
