import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { calculateDigitalWellnessIndex, calculateSwitchingPenaltyBurden } from "@/lib/research";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json({ error: "userId is required" }, { status: 400 });
  }

  const [investments, metrics, graphNodes, graphEdges] = await Promise.all([
    prisma.attentionInvestment.findMany({ where: { userId }, orderBy: { timestamp: "desc" } }),
    prisma.switchingPenaltyMetric.findMany({ where: { userId }, orderBy: { timestamp: "asc" } }),
    prisma.habitGraphNode.findMany({ where: { userId }, orderBy: { timestamp: "desc" } }),
    prisma.habitGraphEdge.findMany({ where: { userId }, orderBy: { timestamp: "desc" } }),
  ]);

  const dwi = calculateDigitalWellnessIndex({
    attentionStability: 74,
    recoveryCapacity: 68,
    habitStrength: 73,
    sleepHygiene: 62,
    dopamineBalance: 57,
  });

  const latestSpbi = metrics[metrics.length - 1];
  const spbi = latestSpbi
    ? calculateSwitchingPenaltyBurden({
        interruptions: latestSpbi.interruptions,
        refocusCost: latestSpbi.refocusCost,
        cognitiveLoad: latestSpbi.cognitiveLoad,
      })
    : null;

  return NextResponse.json({
    dwi,
    spbi,
    investments,
    metrics,
    graphNodes,
    graphEdges,
  });
}
