import { clamp } from "@/lib/utils";

export type WellnessInput = {
  appSwitches: number;
  notificationInterruptions: number;
  focusMinutes: number;
  shortContentMinutes: number;
  sleepScreenMinutes: number;
  downtimeMinutes: number;
  habitStreaks: number;
};

export type WellnessScores = {
  attentionScore: number;
  switchingPenaltyLost: number;
  dopamineBalanceScore: number;
  downtimeScore: number;
  sleepScore: number;
  neuroplasticityScore: number;
  attentionCoins: number;
  insights: string[];
};

export type DigitalWellnessInput = {
  attentionScore: number;
  sleepScore: number;
  detoxScore: number;
  focusConsistency: number;
  habitStrength: number;
};

export type DigitalWellnessScore = {
  total: number;
  breakdown: {
    attentionScore: number;
    sleepScore: number;
    detoxScore: number;
    focusConsistency: number;
    habitStrength: number;
  };
  interpretation: string;
};

export type SwitchingPenaltyInput = {
  phoneChecksPerDay: number;
  interruptionsPerHour: number;
  focusHours: number;
};

export type SwitchingPenaltyResult = {
  timeLostMinutes: number;
  productivityLossPercent: number;
  cognitiveFatigueScore: number;
  summary: string;
};

export type AttentionPortfolioInput = {
  baseCoins: number;
  deepWorkMinutes: number;
  scrollingMinutes: number;
  focusSessions: number;
};

export type AttentionPortfolioResult = {
  earnedCoins: number;
  spentCoins: number;
  netCoins: number;
  compoundGrowthPercent: number;
  investmentLabel: string;
};

export function calculateWellnessScores(input: WellnessInput): WellnessScores {
  const switchingPenaltyLost = Math.round(
    input.appSwitches * 2.6 + input.notificationInterruptions * 1.8,
  );
  const focusBoost = Math.min(26, input.focusMinutes / 8);
  const attentionScore = clamp(
    Math.round(82 - switchingPenaltyLost * 0.7 - input.shortContentMinutes * 0.12 + focusBoost),
  );
  const dopamineBalanceScore = clamp(
    Math.round(88 - input.shortContentMinutes * 0.4 - input.notificationInterruptions * 1.5),
  );
  const downtimeScore = clamp(
    Math.round(35 + input.downtimeMinutes * 1.4 - input.shortContentMinutes * 0.1),
  );
  const sleepScore = clamp(
    Math.round(84 - input.sleepScreenMinutes * 0.5 + input.downtimeMinutes * 0.2),
  );
  const neuroplasticityScore = clamp(
    Math.round(42 + input.habitStreaks * 3 + input.downtimeMinutes * 0.25),
  );
  const attentionCoins = clamp(
    Math.round(100 - input.shortContentMinutes * 0.45 - switchingPenaltyLost * 0.2 + input.focusMinutes * 0.18),
  );

  const insights: string[] = [];
  if (input.appSwitches > 10) insights.push("You are paying a high switching tax. Batch app changes into windows.");
  if (input.shortContentMinutes > 90) insights.push("Short-form content is dominating your dopamine loop. Trigger a detox window.");
  if (input.sleepScreenMinutes > 45) insights.push("Late-night screen exposure is eroding sleep quality. Move to a digital sunset routine.");
  if (input.downtimeMinutes < 25) insights.push("Your brain is under-recovered. Add micro downtime or a nature break.");
  if (input.habitStreaks >= 5) insights.push("Your habit rewiring streak is compounding neuroplastic gains.");

  if (!insights.length) insights.push("Strong attention hygiene today. Keep investing coins into deep work.");

  return {
    attentionScore,
    switchingPenaltyLost,
    dopamineBalanceScore,
    downtimeScore,
    sleepScore,
    neuroplasticityScore,
    attentionCoins,
    insights,
  };
}

export function estimateSwitchingLoss(appSwitches: number, notificationInterruptions: number) {
  return Math.round(appSwitches * 2.6 + notificationInterruptions * 1.8);
}

export function calculateDopamineOverload(shortContentMinutes: number, appSwitches: number) {
  return clamp(Math.round(shortContentMinutes * 0.6 + appSwitches * 1.5));
}

export function calculateSleepRisk(screenMinutes: number) {
  return clamp(Math.round(screenMinutes * 0.9));
}

export function buildDailyReport(input: WellnessInput) {
  const scores = calculateWellnessScores(input);
  return {
    title: "Daily NeuroFlow Report",
    summary: `You spent ${scores.switchingPenaltyLost} minutes in switching penalty and finished the day with ${scores.attentionCoins} attention coins.`,
    coachPrompt:
      scores.attentionScore < 65
        ? "Your attention budget is low. A detox and two deep work sprints would help reset the system."
        : "Your brain economy is healthy. Protect the streak and keep your evening low-stimulus.",
    ...scores,
  };
}

export function calculateDigitalWellnessScore(input: DigitalWellnessInput): DigitalWellnessScore {
  const weightedTotal =
    input.attentionScore * 0.25 +
    input.sleepScore * 0.2 +
    input.detoxScore * 0.15 +
    input.focusConsistency * 0.2 +
    input.habitStrength * 0.2;

  const total = clamp(Math.round(weightedTotal));
  const interpretation =
    total >= 80
      ? "Healthy attention architecture. Your brain economy is compounding."
      : total >= 60
        ? "Stable baseline with clear upside from better recovery and less switching."
        : "High cognitive friction. The biggest gains will come from sleep, focus, and detox routines.";

  return {
    total,
    breakdown: {
      attentionScore: input.attentionScore,
      sleepScore: input.sleepScore,
      detoxScore: input.detoxScore,
      focusConsistency: input.focusConsistency,
      habitStrength: input.habitStrength,
    },
    interpretation,
  };
}

export function calculateSwitchingPenalty(input: SwitchingPenaltyInput): SwitchingPenaltyResult {
  const timeLostMinutes = Math.round(
    input.phoneChecksPerDay * 1.7 + input.interruptionsPerHour * 11.5 + input.focusHours * 2.2,
  );
  const productivityLossPercent = clamp(Math.round(timeLostMinutes * 1.1 + input.interruptionsPerHour * 3));
  const cognitiveFatigueScore = clamp(Math.round(input.phoneChecksPerDay * 1.6 + input.interruptionsPerHour * 9 + input.focusHours * 4));

  return {
    timeLostMinutes,
    productivityLossPercent,
    cognitiveFatigueScore,
    summary:
      timeLostMinutes > 60
        ? "Switching penalty is high. Batch checks, mute notifications, and build longer focus blocks."
        : "Switching penalty is moderate. Fewer interruptions would preserve more deep work energy.",
  };
}

export function calculateAttentionPortfolio(input: AttentionPortfolioInput): AttentionPortfolioResult {
  const earnedCoins = Math.round(input.baseCoins + input.deepWorkMinutes * 0.35 + input.focusSessions * 8);
  const spentCoins = Math.round(input.scrollingMinutes * 0.45);
  const netCoins = Math.max(0, earnedCoins - spentCoins);
  const compoundGrowthPercent = clamp(Math.round(input.focusSessions * 7 + input.deepWorkMinutes * 0.12 - input.scrollingMinutes * 0.08));

  return {
    earnedCoins,
    spentCoins,
    netCoins,
    compoundGrowthPercent,
    investmentLabel: netCoins >= 100 ? "Strong focus portfolio" : netCoins >= 60 ? "Positive attention balance" : "Attention debt alert",
  };
}
