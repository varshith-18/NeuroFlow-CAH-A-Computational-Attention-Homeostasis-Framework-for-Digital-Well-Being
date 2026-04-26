import { clamp } from "@/lib/utils";

export type CognitiveAttentionHomeostasisInput = {
  attentionLoad: number;
  dopamineOverstimulation: number;
  switchingPenalty: number;
  attentionStability: number;
  recoveryCapacity: number;
  healthyHabitStrength: number;
};

export type CognitiveAttentionHomeostasisResult = {
  dwi: number;
  equilibriumState: "stable" | "fragile" | "disrupted";
  numerator: number;
  denominator: number;
};

export type SwitchingPenaltyBurdenInput = {
  interruptions: number;
  refocusCost: number;
  cognitiveLoad: number;
};

export type SwitchingPenaltyBurdenResult = {
  spbi: number;
  burdenLabel: string;
};

export type AdaptiveDopamineRegulationInput = {
  dopamineSpikes: number;
  recoveryDebt: number;
  stimulationSaturation: number;
};

export type AdaptiveDopamineRegulationResult = {
  adrIndex: number;
  regulationState: "balanced" | "overstimulated" | "depleted";
};

export type NeuroplasticHabitRewiringInput = {
  relapseRisk: number;
  interventionResponsiveness: number;
  rewiringProgress: number;
};

export type NeuroplasticHabitRewiringResult = {
  rewiringEffect: number;
  nextAction: string;
};

export type DigitalWellnessRiskInput = {
  burnoutSignals: number;
  attentionCollapseSignals: number;
  addictionEscalationSignals: number;
  sleepDegradationSignals: number;
};

export type DigitalWellnessRiskResult = {
  riskScore: number;
  riskTier: "low" | "moderate" | "high" | "critical";
};

export type DigitalWellnessIndexInput = {
  attentionStability: number;
  recoveryCapacity: number;
  habitStrength: number;
  sleepHygiene: number;
  dopamineBalance: number;
};

export type DigitalWellnessIndexResult = {
  dwi: number;
  components: DigitalWellnessIndexInput;
  label: string;
};

export type AttentionCapitalMovementInput = {
  previousCapital: number;
  investments: number;
  leakage: number;
};

export type AttentionCapitalMovementResult = {
  currentCapital: number;
  attentionROI: number;
  attentionDebt: number;
};

export type HabitRewiringVelocityInput = {
  repetition: number;
  reinforcementStrength: number;
  relapseProbability: number;
};

export type HabitRewiringVelocityResult = {
  rewiringVelocity: number;
  rewiringStatus: string;
};

export type PredictiveAttentionDecayInput = {
  currentAttention: number;
  doomscrollHoursPerWeek: number;
  burnoutSignals: number;
  addictionEscalationSignals: number;
  recoveryMinutesPerDay: number;
};

export type PredictiveAttentionDecayResult = {
  projectedAttentionAt30Days: number;
  burnoutRisk: number;
  addictionEscalationRisk: number;
  decayLabel: string;
};

export type DigitalTwinProjectionInput = {
  baselineAttention: number;
  doomscrollHoursPerWeek: number;
  recoveryMinutesPerDay: number;
};

export type DigitalTwinProjectionResult = {
  projectedAttentionInSixMonths: number;
  projectedRisk: string;
};

export function calculateCognitiveAttentionHomeostasis(
  input: CognitiveAttentionHomeostasisInput,
): CognitiveAttentionHomeostasisResult {
  const numerator = input.attentionLoad + input.dopamineOverstimulation + input.switchingPenalty;
  const denominator = Math.max(1, input.attentionStability + input.recoveryCapacity + input.healthyHabitStrength);
  const raw = clamp(Math.round(100 - numerator * 0.9 + denominator * 1.6));

  return {
    dwi: raw,
    numerator,
    denominator,
    equilibriumState: raw >= 75 ? "stable" : raw >= 50 ? "fragile" : "disrupted",
  };
}

export function calculateSwitchingPenaltyBurden(
  input: SwitchingPenaltyBurdenInput,
): SwitchingPenaltyBurdenResult {
  const spbi = Math.round(input.interruptions * input.refocusCost * input.cognitiveLoad);

  return {
    spbi,
    burdenLabel: spbi >= 250 ? "severe switching burden" : spbi >= 120 ? "elevated switching burden" : "manageable switching burden",
  };
}

export function calculateAdaptiveDopamineRegulation(
  input: AdaptiveDopamineRegulationInput,
): AdaptiveDopamineRegulationResult {
  const adrIndex = clamp(Math.round(100 - input.dopamineSpikes * 0.5 - input.recoveryDebt * 0.7 - input.stimulationSaturation * 0.4));

  return {
    adrIndex,
    regulationState: adrIndex >= 70 ? "balanced" : adrIndex >= 45 ? "overstimulated" : "depleted",
  };
}

export function calculateNeuroplasticHabitRewiring(
  input: NeuroplasticHabitRewiringInput,
): NeuroplasticHabitRewiringResult {
  const rewiringEffect = clamp(
    Math.round(input.interventionResponsiveness * 0.5 + input.rewiringProgress * 0.6 - input.relapseRisk * 0.7),
  );

  return {
    rewiringEffect,
    nextAction:
      rewiringEffect >= 70
        ? "Increase challenge difficulty and reinforce identity-based habits."
        : rewiringEffect >= 45
          ? "Trigger a micro-intervention and log the new cue-routine-reward loop."
          : "Predict relapse and insert a low-friction recovery intervention immediately.",
  };
}

export function calculateDigitalWellnessRisk(input: DigitalWellnessRiskInput): DigitalWellnessRiskResult {
  const riskScore = clamp(
    Math.round(input.burnoutSignals * 0.3 + input.attentionCollapseSignals * 0.3 + input.addictionEscalationSignals * 0.25 + input.sleepDegradationSignals * 0.15),
  );

  return {
    riskScore,
    riskTier: riskScore >= 80 ? "critical" : riskScore >= 60 ? "high" : riskScore >= 35 ? "moderate" : "low",
  };
}

export function projectDigitalTwin(input: DigitalTwinProjectionInput): DigitalTwinProjectionResult {
  const projectedAttentionInSixMonths = clamp(
    Math.round(input.baselineAttention - input.doomscrollHoursPerWeek * 2.4 + input.recoveryMinutesPerDay * 0.5),
  );

  return {
    projectedAttentionInSixMonths,
    projectedRisk:
      projectedAttentionInSixMonths >= 70
        ? "The digital twin predicts resilience if the current recovery routine persists."
        : "The digital twin predicts declining attention unless doomscrolling is reduced and recovery is raised.",
  };
}

export function buildAttentionCapitalNarrative(netCoins: number) {
  return {
    title: "Attention Capital Theory",
    description:
      netCoins >= 100
        ? "Strong attention capital: focus investments are compounding and distraction debt is low."
        : netCoins >= 60
          ? "Balanced attention capital: protect your investments and reduce leakage."
          : "Attention capital deficit: scrolling is outpacing deep-work investment.",
  };
}

export function calculateDigitalWellnessIndex(
  input: DigitalWellnessIndexInput,
): DigitalWellnessIndexResult {
  const weighted =
    input.attentionStability * 0.3 +
    input.recoveryCapacity * 0.2 +
    input.habitStrength * 0.2 +
    input.sleepHygiene * 0.15 +
    input.dopamineBalance * 0.15;

  const dwi = clamp(Math.round(weighted));

  return {
    dwi,
    components: input,
    label: dwi >= 80 ? "high resilience" : dwi >= 60 ? "recoverable strain" : "elevated digital friction",
  };
}

export function calculateAttentionCapitalMovement(
  input: AttentionCapitalMovementInput,
): AttentionCapitalMovementResult {
  const currentCapital = Math.max(0, input.previousCapital + input.investments - input.leakage);
  const attentionROI = input.previousCapital <= 0 ? currentCapital : clamp(Math.round((input.investments / Math.max(1, input.leakage)) * 100));

  return {
    currentCapital,
    attentionROI,
    attentionDebt: Math.max(0, input.leakage - input.investments),
  };
}

export function calculateHabitRewiringVelocity(
  input: HabitRewiringVelocityInput,
): HabitRewiringVelocityResult {
  const rewiringVelocity = clamp(
    Math.round(input.repetition * 0.35 + input.reinforcementStrength * 0.55 - input.relapseProbability * 65),
  );

  return {
    rewiringVelocity,
    rewiringStatus:
      rewiringVelocity >= 70
        ? "strong rewiring momentum"
        : rewiringVelocity >= 45
          ? "emerging rewiring momentum"
          : "fragile rewiring trajectory",
  };
}

export function buildACFDescription() {
  return {
    title: "NeuroFlow-CAH Framework",
    description:
      "Attention Capital treats attention as a finite asset with expenditure, investments, returns, and debt tracked over time within the Computational Attention Homeostasis Framework.",
  };
}

export function calculatePredictiveAttentionDecay(
  input: PredictiveAttentionDecayInput,
): PredictiveAttentionDecayResult {
  const projectedAttentionAt30Days = clamp(
    Math.round(input.currentAttention - input.doomscrollHoursPerWeek * 2.2 - input.burnoutSignals * 0.6 + input.recoveryMinutesPerDay * 0.4),
  );

  const burnoutRisk = clamp(Math.round(input.burnoutSignals * 1.2 + input.doomscrollHoursPerWeek * 2.4));
  const addictionEscalationRisk = clamp(Math.round(input.addictionEscalationSignals * 1.3 + input.doomscrollHoursPerWeek * 1.8));

  return {
    projectedAttentionAt30Days,
    burnoutRisk,
    addictionEscalationRisk,
    decayLabel:
      projectedAttentionAt30Days >= 70
        ? "stable attention trajectory"
        : projectedAttentionAt30Days >= 50
          ? "attention decay watch"
          : "rapid attention decay risk",
  };
}

export function buildResearchContributions() {
  return [
    "Cognitive Attention Homeostasis (CAH), a theoretical model of digital well-being equilibrium.",
    "Digital Wellness Index (DWI), a quantifiable metric for digital health.",
    "Attention Capital (ACF), modeling attention as an investable cognitive resource within NeuroFlow-CAH.",
    "Switching Penalty Burden Index (SPBI), measuring interruption-driven cognitive cost.",
    "Neuroplastic Habit Rewiring Graph (NHRG), a graph-based adaptive intervention model.",
    "A research prototype implementing and validating these constructs.",
  ];
}

export function buildEvaluationProtocol() {
  return {
    studyDesign: "2-week pre/post intervention study with 20-30 participants.",
    metrics: [
      "Focus duration",
      "Switching frequency",
      "Perceived distraction",
      "Sleep quality",
      "DWI score",
    ],
    experiments: [
      "Experiment 1: effect of Attention Capital interventions on DWI.",
      "Experiment 2: SPBI reduction through interventions.",
      "Experiment 3: NHRG rewiring effectiveness.",
    ],
    hypotheses: [
      "H1: Higher Attention Capital predicts lower digital distraction.",
      "H2: Reducing SPBI improves sustained focus.",
      "H3: Adaptive rewiring interventions improve DWI over time.",
    ],
  };
}