import { NextResponse } from "next/server";
import { wellnessEventSchema } from "@/lib/validators";
import { buildDailyReport } from "@/lib/scoring";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  const body = await req.json();
  const data = wellnessEventSchema.parse(body);
  const report = buildDailyReport(data);

  await prisma.wellnessScore.create({
    data: {
      userId: data.userId,
      attentionScore: report.attentionScore,
      dopamineBalanceScore: report.dopamineBalanceScore,
      sleepScore: report.sleepScore,
      downtimeScore: report.downtimeScore,
      neuroplasticityScore: report.neuroplasticityScore,
      switchingPenaltyLost: report.switchingPenaltyLost,
      attentionCoins: report.attentionCoins,
      insights: report.insights.join(" "),
    },
  });

  return NextResponse.json(report);
}
