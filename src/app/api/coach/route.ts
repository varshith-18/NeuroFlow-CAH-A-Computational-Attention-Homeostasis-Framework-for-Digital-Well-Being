import { NextResponse } from "next/server";
import { coachPromptSchema } from "@/lib/validators";
import { generateCoachReply } from "@/lib/ai";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  const body = await req.json();
  const data = coachPromptSchema.parse(body);
  const response = await generateCoachReply(data.message, data.context);

  if (data.userId) {
    await prisma.aiConversation.create({
      data: {
        userId: data.userId,
        prompt: data.message,
        response,
        context: data.context,
      },
    });
  }

  return NextResponse.json({ response });
}
