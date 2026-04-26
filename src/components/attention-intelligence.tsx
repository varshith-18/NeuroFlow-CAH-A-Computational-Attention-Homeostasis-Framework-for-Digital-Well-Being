"use client";

import { useMemo, useState } from "react";
import { Badge, GlassCard, ProgressBar, SectionHeading } from "@/components/ui";
import {
  attentionPortfolio,
  neuroplasticityMap,
} from "@/lib/mock-data";
import {
  calculateAttentionPortfolio,
  calculateDigitalWellnessScore,
  calculateSwitchingPenalty,
} from "@/lib/scoring";

export function AttentionWalletSection() {
  const portfolio = useMemo(
    () =>
      calculateAttentionPortfolio({
        baseCoins: 100,
        deepWorkMinutes: 210,
        scrollingMinutes: 78,
        focusSessions: 4,
      }),
    [],
  );

  return (
    <GlassCard className="p-6">
      <SectionHeading eyebrow="Attention Capital Framework" title="Weekly attention investments ledger" description="Treat attention like capital. Deep work earns. Scrolling spends. The ledger compounds when you invest in focus." />
      <div className="mt-6 grid gap-4 md:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center justify-between text-sm text-slate-300">
            <span>Net coins</span>
            <Badge tone="emerald">{portfolio.investmentLabel}</Badge>
          </div>
          <p className="mt-4 text-5xl font-semibold text-white">{portfolio.netCoins}</p>
          <p className="mt-3 text-sm text-slate-400">+{portfolio.earnedCoins} earned, -{portfolio.spentCoins} spent</p>
          <div className="mt-5 rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4 text-sm text-cyan-50">
            Compound growth: {portfolio.compoundGrowthPercent}%
          </div>
        </div>
        <div className="space-y-4">
          {attentionPortfolio.map((point) => (
            <div key={point.week} className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <div className="mb-3 flex items-center justify-between text-sm text-slate-300">
                <span>{point.week}</span>
                <span>Invested {point.invested} / Spent {point.spent}</span>
              </div>
              <div className="grid gap-2">
                <ProgressBar value={point.invested} />
                <div className="h-2 rounded-full bg-white/10"><div className="h-2 rounded-full" style={{ width: `${point.spent}%`, backgroundImage: "linear-gradient(90deg, #fb7185 0%, #f59e0b 100%)" }} /></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}

export function SwitchingPenaltyCalculator() {
  const [phoneChecksPerDay, setPhoneChecksPerDay] = useState(14);
  const [interruptionsPerHour, setInterruptionsPerHour] = useState(6);
  const [focusHours, setFocusHours] = useState(4);

  const result = useMemo(
    () => calculateSwitchingPenalty({ phoneChecksPerDay, interruptionsPerHour, focusHours }),
    [phoneChecksPerDay, interruptionsPerHour, focusHours],
  );

  return (
    <GlassCard className="p-6">
      <SectionHeading eyebrow="Switching Penalty Calculator" title="See the real cost of interruptions" description="Input phone checks and interruptions per hour to estimate time lost, productivity loss, and cognitive fatigue." />
      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-5">
          <label className="block text-sm text-slate-300">
            Phone checks per day: <span className="text-white">{phoneChecksPerDay}</span>
            <input type="range" min="0" max="50" value={phoneChecksPerDay} onChange={(event) => setPhoneChecksPerDay(Number(event.target.value))} className="mt-3 w-full" />
          </label>
          <label className="block text-sm text-slate-300">
            Interruptions per hour: <span className="text-white">{interruptionsPerHour}</span>
            <input type="range" min="0" max="15" value={interruptionsPerHour} onChange={(event) => setInterruptionsPerHour(Number(event.target.value))} className="mt-3 w-full" />
          </label>
          <label className="block text-sm text-slate-300">
            Focus hours protected: <span className="text-white">{focusHours}</span>
            <input type="range" min="1" max="10" value={focusHours} onChange={(event) => setFocusHours(Number(event.target.value))} className="mt-3 w-full" />
          </label>
        </div>
        <div className="grid gap-3">
          <div className="rounded-3xl bg-white/5 p-4"><p className="text-sm text-slate-400">Time lost</p><p className="mt-2 text-3xl font-semibold text-white">{result.timeLostMinutes}m</p></div>
          <div className="rounded-3xl bg-white/5 p-4"><p className="text-sm text-slate-400">Productivity loss</p><p className="mt-2 text-3xl font-semibold text-white">{result.productivityLossPercent}%</p></div>
          <div className="rounded-3xl bg-white/5 p-4"><p className="text-sm text-slate-400">Cognitive fatigue</p><p className="mt-2 text-3xl font-semibold text-white">{result.cognitiveFatigueScore}/100</p></div>
          <div className="rounded-3xl border border-amber-300/20 bg-amber-400/10 p-4 text-sm text-amber-50">{result.summary}</div>
        </div>
      </div>
    </GlassCard>
  );
}

export function NeuroplasticityRewiringMap() {
  return (
    <GlassCard className="p-6">
      <SectionHeading eyebrow="Rewiring Map" title="See habits weaken and focus circuits strengthen" description="A simple visual map of cue, routine, replacement, and reward makes the neuroplasticity story easy to explain in class." />
      <div className="mt-6 grid gap-3 md:grid-cols-4">
        {neuroplasticityMap.map((node, index) => (
          <div key={node.label} className="rounded-3xl border border-white/10 bg-white/5 p-4">
            <Badge tone={index === 0 ? "amber" : index === 1 ? "rose" : index === 2 ? "cyan" : "emerald"}>{node.label}</Badge>
            <p className="mt-4 text-lg font-semibold text-white">{node.value}</p>
            <div className="mt-4"><ProgressBar value={node.strength} /></div>
            <p className="mt-2 text-xs text-slate-400">Strength {node.strength}/100</p>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}

export function DigitalWellnessScoreCard() {
  const score = useMemo(
    () =>
      calculateDigitalWellnessScore({
        attentionScore: 74,
        sleepScore: 62,
        detoxScore: 57,
        focusConsistency: 69,
        habitStrength: 73,
      }),
    [],
  );

  const breakdownRows = [
    { label: "Attention", weight: 25, value: score.breakdown.attentionScore },
    { label: "Sleep", weight: 20, value: score.breakdown.sleepScore },
    { label: "Detox", weight: 15, value: score.breakdown.detoxScore },
    { label: "Focus consistency", weight: 20, value: score.breakdown.focusConsistency },
    { label: "Habit strength", weight: 20, value: score.breakdown.habitStrength },
  ];

  return (
    <GlassCard className="p-6">
      <SectionHeading eyebrow="Digital Wellness Score" title="A measurable formula for brain health" description="DW Score = attention, sleep, detox, focus consistency, and habit strength. Total is normalized to 100." />
      <div className="mt-6 grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-3xl border border-cyan-300/20 bg-cyan-400/10 p-5">
          <p className="text-sm text-cyan-50/80">DW Score</p>
          <p className="mt-2 text-6xl font-semibold text-white">{score.total}</p>
          <p className="mt-3 text-sm leading-6 text-cyan-50">{score.interpretation}</p>
        </div>
        <div className="grid gap-3">
          {breakdownRows.map((item) => (
            <div key={item.label} className="rounded-2xl bg-white/5 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-300">{item.label}</span>
                <span className="text-white">{item.weight}%</span>
              </div>
              <div className="mt-3"><ProgressBar value={item.value} /></div>
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}
