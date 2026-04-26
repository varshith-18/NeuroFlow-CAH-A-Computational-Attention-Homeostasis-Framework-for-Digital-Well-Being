import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { attentionInvestmentSchema } from "@/lib/validators";
import { calculateAttentionCapitalMovement } from "@/lib/research";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json({ error: "userId is required" }, { status: 400 });
  }

  const investments = await prisma.attentionInvestment.findMany({
    where: { userId },
    orderBy: { timestamp: "desc" },
  });

  return NextResponse.json({
    investments,
    portfolio: calculateAttentionCapitalMovement({
      previousCapital: 82,
      investments: investments.reduce((total, item) => total + item.minutesInvested, 0),
      leakage: Math.round(investments.reduce((total, item) => total + (100 - item.focusReturnScore), 0) / 4),
    }),
  });
}

export async function POST(req: Request) {
  const body = await req.json();
  const data = attentionInvestmentSchema.parse(body);

  const saved = await prisma.attentionInvestment.create({
    data: {
      ...data,
      timestamp: data.timestamp ?? new Date(),
    },
  });

  return NextResponse.json(saved);
}
