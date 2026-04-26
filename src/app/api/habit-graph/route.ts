import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { calculateHabitRewiringVelocity } from "@/lib/research";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json({ error: "userId is required" }, { status: 400 });
  }

  const [nodes, edges] = await Promise.all([
    prisma.habitGraphNode.findMany({ where: { userId }, orderBy: { timestamp: "desc" } }),
    prisma.habitGraphEdge.findMany({ where: { userId }, orderBy: { timestamp: "desc" } }),
  ]);

  const rewiringVelocity = edges.map((edge) => ({
    edge: `${edge.sourceLabel} → ${edge.targetLabel}`,
    velocity: calculateHabitRewiringVelocity({
      repetition: edge.repetition,
      reinforcementStrength: edge.reinforcementStrength,
      relapseProbability: edge.relapseProbability,
    }).rewiringVelocity,
  }));

  return NextResponse.json({ nodes, edges, rewiringVelocity });
}
