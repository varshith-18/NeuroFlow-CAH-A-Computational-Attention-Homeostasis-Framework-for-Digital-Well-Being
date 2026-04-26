import { calculateDopamineOverload, calculateSleepRisk, estimateSwitchingLoss } from "@/lib/scoring";

export type WellnessProfile = {
  focusStruggle: number;
  sleepQuality: number;
  overthinkingLevel: number;
  socialDependency: number;
  screenTimeHours: number;
};

export function generateWellnessPlan(profile: WellnessProfile) {
  const switchingPenalty = estimateSwitchingLoss(Math.round(profile.screenTimeHours * 3), profile.overthinkingLevel);
  const dopamineOverload = calculateDopamineOverload(Math.round(profile.screenTimeHours * 18), profile.socialDependency);
  const sleepRisk = calculateSleepRisk(Math.round((10 - profile.sleepQuality) * 8 + profile.screenTimeHours * 6));

  const plan = [
    profile.focusStruggle >= 7 ? "Use 2 focus blocks before any social media check." : "Keep a single deep work block before lunch.",
    dopamineOverload > 60 ? "Enable Digital Fast Mode after 9 pm." : "Keep short-content exposure in two scheduled windows.",
    sleepRisk > 55 ? "Activate Sleep Hygiene Guardian and a 45-minute digital sunset." : "Protect a 30-minute screen-free wind-down.",
    profile.overthinkingLevel >= 7 ? "Run a 5-minute thought dump and balcony technique before bed." : "Practice a quick breathing reset when thoughts speed up.",
  ];

  return {
    attentionHealthProfile: profile.focusStruggle >= 7 ? "High distraction, recoverable with structured boundaries." : "Stable attention baseline with room for optimization.",
    switchingPenalty,
    dopamineOverload,
    sleepRisk,
    plan,
  };
}

export function buildHabitLoopSuggestion(habit: string) {
  return {
    cue: habit.includes("night") ? "Boredom after 10 pm" : "First phone unlock",
    routine: habit.includes("focus") ? "Start a 25-minute deep work block" : "Swap the scroll with a 3-minute breath reset",
    reward: habit.includes("focus") ? "Attention coins and a clean streak" : "Calmness and sleep protection",
  };
}

export function generateDetoxIntervention(overloadScore: number) {
  if (overloadScore >= 75) {
    return {
      label: "Digital Fast Mode",
      duration: "45 minutes",
      message: "Your brain is overstimulated. Lock shorts, reels, and infinite scroll for a recovery window.",
    };
  }

  return {
    label: "Micro Downtime",
    duration: "10 minutes",
    message: "A short recovery break will restore attention before the next focus block.",
  };
}
