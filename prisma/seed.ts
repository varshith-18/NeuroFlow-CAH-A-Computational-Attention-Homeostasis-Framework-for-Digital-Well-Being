import { PrismaClient, EventType, HabitCategory, RewardType } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await hash("NeuroFlow123!", 10);
  const user = await prisma.user.upsert({
    where: { email: "demo@neuroflow.app" },
    update: {},
    create: {
      email: "demo@neuroflow.app",
      name: "NeuroFlow Demo",
      passwordHash,
      role: "admin",
      onboarding: {
        create: {
          screenTimeHours: 5.2,
          focusStruggle: 8,
          sleepQuality: 4,
          socialDependency: 7,
          overthinkingLevel: 8,
          goals: "Rewire attention, reduce scrolling, and sleep better.",
          assessmentScore: 62,
          planSummary: "Focus blocks, detox windows, sleep guardrails, and breathing breaks."
        }
      },
      habits: {
        create: [
          {
            name: "Night Scroll Rewire",
            category: HabitCategory.detox,
            cue: "Boredom after 10 pm",
            routine: "3-minute breathing reset",
            reward: "Calmness streak"
          },
          {
            name: "Morning Deep Work",
            category: HabitCategory.attention,
            cue: "First coffee",
            routine: "90-minute focus sprint",
            reward: "Attention coins"
          }
        ]
      },
      focusSessions: {
        create: [
          { title: "Essay sprint", durationMinutes: 50, status: "completed", focusScore: 88 },
          { title: "Concept review", durationMinutes: 25, status: "interrupted", focusScore: 54 }
        ]
      },
      attentionEvents: {
        create: [
          { type: EventType.deep_work, impactScore: 18, context: "Morning sprint" },
          { type: EventType.short_content, impactScore: -22, context: "Short-form binge" }
        ]
      },
      switchingEvents: {
        create: [
          { sourceApp: "Notion", targetApp: "Instagram", lostMinutes: 18, interruptionKind: "notification" },
          { sourceApp: "PDF Reader", targetApp: "Messages", lostMinutes: 11, interruptionKind: "chat" }
        ]
      },
      sleepLogs: {
        create: [{ screenMinutes: 74, sleepScore: 58, digitalSleepRisk: 71, note: "Late-night reels" }]
      },
      wellnessScores: {
        create: [{ attentionScore: 61, dopamineBalanceScore: 45, sleepScore: 58, downtimeScore: 44, neuroplasticityScore: 56, switchingPenaltyLost: 47, attentionCoins: 63, insights: "Your best gains will come from trimming evening stimulation and consolidating app switches." }]
      },
      rewards: {
        create: [{ label: "Focus Streak", type: RewardType.streak, value: 7 }]
      },
      notifications: {
        create: [{ type: "insight", title: "Attention Wallet updated", body: "You earned 15 coins for two deep work sessions." }]
      }
    }
  });

  await prisma.challenge.createMany({
    data: [
      { userId: user.id, title: "7-Day Digital Sunset", description: "Stop short-content after 9 pm for a week.", status: "in_progress", xpReward: 120 },
      { userId: user.id, title: "Attention Wallet Budget", description: "Keep daily attention coins above 40 for three days.", status: "open", xpReward: 80 }
    ]
  });

  await prisma.detoxPlan.create({
    data: {
      userId: user.id,
      title: "Adaptive Digital Fast",
      description: "The coach will insert micro detox windows after high stimulation loops.",
      progress: 38
    }
  });

  await prisma.attentionInvestment.createMany({
    data: [
      { userId: user.id, activityType: "deep work sprint", minutesInvested: 90, focusReturnScore: 78 },
      { userId: user.id, activityType: "study block", minutesInvested: 75, focusReturnScore: 72 },
      { userId: user.id, activityType: "mindfulness practice", minutesInvested: 20, focusReturnScore: 64 },
      { userId: user.id, activityType: "digital detox", minutesInvested: 45, focusReturnScore: 81 },
    ],
  });

  await prisma.switchingPenaltyMetric.createMany({
    data: [
      { userId: user.id, interruptions: 14, refocusCost: 3.2, cognitiveLoad: 5.4, spbi: 242 },
      { userId: user.id, interruptions: 12, refocusCost: 3.0, cognitiveLoad: 5.0, spbi: 180 },
      { userId: user.id, interruptions: 9, refocusCost: 2.7, cognitiveLoad: 4.6, spbi: 112 },
      { userId: user.id, interruptions: 7, refocusCost: 2.4, cognitiveLoad: 4.1, spbi: 69 },
    ],
  });

  await prisma.habitGraphNode.createMany({
    data: [
      { userId: user.id, nodeType: "trigger", label: "Distraction triggers", strength: 46 },
      { userId: user.id, nodeType: "intervention", label: "Interventions", strength: 68 },
      { userId: user.id, nodeType: "habit", label: "Habits", strength: 72 },
      { userId: user.id, nodeType: "loop", label: "Focus loops", strength: 84 },
    ],
  });

  await prisma.habitGraphEdge.createMany({
    data: [
      { userId: user.id, sourceLabel: "Distraction triggers", targetLabel: "Interventions", repetition: 18, reinforcementStrength: 55, relapseProbability: 0.42, weight: 0.58 },
      { userId: user.id, sourceLabel: "Interventions", targetLabel: "Habits", repetition: 16, reinforcementStrength: 72, relapseProbability: 0.28, weight: 0.74 },
      { userId: user.id, sourceLabel: "Habits", targetLabel: "Focus loops", repetition: 22, reinforcementStrength: 81, relapseProbability: 0.19, weight: 0.89 },
    ],
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
