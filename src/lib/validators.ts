import { z } from "zod";

export const onboardingSchema = z.object({
  screenTimeHours: z.number().min(0).max(24),
  focusStruggle: z.number().int().min(1).max(10),
  sleepQuality: z.number().int().min(1).max(10),
  socialDependency: z.number().int().min(1).max(10),
  overthinkingLevel: z.number().int().min(1).max(10),
  goals: z.string().min(3).max(500),
});

export const coachPromptSchema = z.object({
  userId: z.string().optional(),
  message: z.string().min(3).max(1000),
  context: z.string().optional(),
});

export const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
  name: z.string().min(2).max(80).optional(),
});

export const wellnessEventSchema = z.object({
  userId: z.string(),
  appSwitches: z.number().int().min(0).default(0),
  notificationInterruptions: z.number().int().min(0).default(0),
  focusMinutes: z.number().int().min(0).default(0),
  shortContentMinutes: z.number().int().min(0).default(0),
  sleepScreenMinutes: z.number().int().min(0).default(0),
  downtimeMinutes: z.number().int().min(0).default(0),
  habitStreaks: z.number().int().min(0).default(0),
});

export const attentionInvestmentSchema = z.object({
  userId: z.string(),
  activityType: z.string().min(2).max(80),
  minutesInvested: z.number().int().min(0),
  focusReturnScore: z.number().int().min(0).max(100),
  timestamp: z.coerce.date().optional(),
});

export const switchingPenaltyMetricSchema = z.object({
  userId: z.string(),
  interruptions: z.number().int().min(0),
  refocusCost: z.number().min(0),
  cognitiveLoad: z.number().min(0),
  spbi: z.number().min(0).optional(),
  timestamp: z.coerce.date().optional(),
});

export const habitGraphNodeSchema = z.object({
  userId: z.string(),
  nodeType: z.string().min(2).max(80),
  label: z.string().min(2).max(120),
  strength: z.number().int().min(0).max(100),
  timestamp: z.coerce.date().optional(),
});

export const habitGraphEdgeSchema = z.object({
  userId: z.string(),
  sourceLabel: z.string().min(2).max(120),
  targetLabel: z.string().min(2).max(120),
  repetition: z.number().int().min(0),
  reinforcementStrength: z.number().int().min(0).max(100),
  relapseProbability: z.number().min(0).max(1),
  weight: z.number().min(0),
  timestamp: z.coerce.date().optional(),
});
