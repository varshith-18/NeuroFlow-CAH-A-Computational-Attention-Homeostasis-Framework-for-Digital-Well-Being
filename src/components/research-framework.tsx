"use client";

import { useMemo } from "react";
import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge, GlassCard, ProgressBar, SectionHeading } from "@/components/ui";
import { buildACFDescription, buildEvaluationProtocol, buildResearchContributions, calculateAdaptiveDopamineRegulation, calculateAttentionCapitalMovement, calculateCognitiveAttentionHomeostasis, calculateDigitalWellnessIndex, calculateDigitalWellnessRisk, calculateHabitRewiringVelocity, calculateNeuroplasticHabitRewiring, calculatePredictiveAttentionDecay, calculateSwitchingPenaltyBurden, projectDigitalTwin } from "@/lib/research";
import { attentionPortfolio, habitGraphEdges, habitGraphNodes, switchingPenaltyTimeline, digitalWellnessWeights } from "@/lib/mock-data";

export function ResearchFrameworkPanel() {
  const cah = useMemo(
    () =>
      calculateCognitiveAttentionHomeostasis({
        attentionLoad: 38,
        dopamineOverstimulation: 27,
        switchingPenalty: 22,
        attentionStability: 64,
        recoveryCapacity: 58,
        healthyHabitStrength: 71,
      }),
    [],
  );

  const dwi = useMemo(
    () =>
      calculateDigitalWellnessIndex({
        attentionStability: 74,
        recoveryCapacity: 68,
        habitStrength: 73,
        sleepHygiene: 62,
        dopamineBalance: 57,
      }),
    [],
  );

  const capitalMovement = useMemo(
    () => calculateAttentionCapitalMovement({ previousCapital: 82, investments: 34, leakage: 11 }),
    [],
  );

  const spbi = useMemo(
    () => calculateSwitchingPenaltyBurden({ interruptions: 14, refocusCost: 3.2, cognitiveLoad: 5.4 }),
    [],
  );

  const adr = useMemo(
    () => calculateAdaptiveDopamineRegulation({ dopamineSpikes: 31, recoveryDebt: 19, stimulationSaturation: 24 }),
    [],
  );

  const nhre = useMemo(
    () => calculateNeuroplasticHabitRewiring({ relapseRisk: 28, interventionResponsiveness: 63, rewiringProgress: 52 }),
    [],
  );

  const rewiringVelocity = useMemo(
    () => calculateHabitRewiringVelocity({ repetition: 22, reinforcementStrength: 81, relapseProbability: 0.19 }),
    [],
  );

  const risk = useMemo(
    () => calculateDigitalWellnessRisk({ burnoutSignals: 38, attentionCollapseSignals: 34, addictionEscalationSignals: 29, sleepDegradationSignals: 26 }),
    [],
  );

  const twin = useMemo(() => projectDigitalTwin({ baselineAttention: 74, doomscrollHoursPerWeek: 8, recoveryMinutesPerDay: 31 }), []);
  const acf = useMemo(() => buildACFDescription(), []);
  const contributions = useMemo(() => buildResearchContributions(), []);
  const evaluation = useMemo(() => buildEvaluationProtocol(), []);
  const attentionDecay = useMemo(
    () =>
      calculatePredictiveAttentionDecay({
        currentAttention: 74,
        doomscrollHoursPerWeek: 8,
        burnoutSignals: 38,
        addictionEscalationSignals: 29,
        recoveryMinutesPerDay: 31,
      }),
    [],
  );

  return (
    <GlassCard className="p-6">
      <SectionHeading eyebrow="Research Framework" title="NeuroFlow-CAH Framework" description="NeuroFlow-CAH Framework (Computational Attention Homeostasis Framework) centers Cognitive Attention Homeostasis, Attention Capital, SPBI, and the Neuroplastic Habit Rewiring Graph as a publishable computational model of digital well-being." />

      <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
        <p className="text-sm text-slate-400">Abstract framing</p>
        <p className="mt-3 text-sm leading-7 text-slate-300">Digital well-being tools largely focus on passive monitoring rather than active cognitive intervention. NeuroFlow-CAH Framework implements a computational framework integrating attention economics, adaptive neuroplastic interventions, and predictive models to improve digital well-being outcomes.</p>
      </div>

      <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-slate-400">Figure 1. NeuroFlow-CAH Framework</p>
          <Badge tone="cyan">Architecture</Badge>
        </div>
        <div className="mt-4 grid gap-4 text-sm text-slate-200 lg:grid-cols-5">
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <p className="font-medium text-white">Behavior Signals</p>
            <p className="mt-2 text-slate-400">app switching, sleep, stimulation</p>
          </div>
          <div className="flex items-center justify-center text-cyan-200">↓</div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <p className="font-medium text-white">Computational Layer</p>
            <p className="mt-2 text-slate-400">CAH | DWI | SPBI | ACF</p>
          </div>
          <div className="flex items-center justify-center text-cyan-200">↓</div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <p className="font-medium text-white">Prediction Layer</p>
            <p className="mt-2 text-slate-400">Digital Twin + Attention Decay</p>
          </div>
        </div>
        <div className="mt-4 grid gap-4 text-sm text-slate-200 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <p className="font-medium text-white">Intervention Layer</p>
            <p className="mt-2 text-slate-400">NHRG + ADR + AI Coaching</p>
          </div>
          <div className="flex items-center justify-center text-cyan-200">↓</div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <p className="font-medium text-white">Outcome Layer</p>
            <p className="mt-2 text-slate-400">Improved Digital Wellness</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center justify-between gap-3">
            <Badge tone="cyan">ACF</Badge>
            <span className="text-sm text-slate-400">Weekly attention investments ledger</span>
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-300">Attention Capital tracks expenditure, investments, returns, and debt as a weekly portfolio. Attention ROI and capital movement make the model measurable.</p>
          <div className="mt-6 grid gap-3 md:grid-cols-4">
            {attentionPortfolio.map((item) => (
              <div key={item.week} className="rounded-2xl bg-slate-950/60 p-4">
                <p className="text-xs text-slate-400">{item.week}</p>
                <p className="mt-2 text-2xl font-semibold text-white">{item.capital}</p>
                <p className="mt-2 text-xs text-cyan-100">ROI {item.roi}%</p>
                <p className="mt-2 text-xs text-slate-400">Debt {item.debt}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4 text-sm text-cyan-50">
            Current capital {capitalMovement.currentCapital} with ROI {capitalMovement.attentionROI}% and debt {capitalMovement.attentionDebt}.
          </div>
        </div>

        <div className="grid gap-3">
          <div className="rounded-2xl bg-white/5 p-4">
            <div className="flex justify-between text-sm"><span className="text-slate-300">Digital Wellness Index</span><Badge tone="emerald">DWI</Badge></div>
            <p className="mt-3 text-3xl font-semibold text-white">{dwi.dwi}</p>
            <p className="mt-2 text-sm text-slate-400">Weighted score across attention, recovery, habits, sleep, and dopamine balance.</p>
            <div className="mt-4 space-y-2 text-xs text-slate-300">
              {digitalWellnessWeights.map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <span>{item.label}</span>
                  <span>{item.weight}%</span>
                </div>
              ))}
            </div>
            <div className="mt-3 grid gap-2 text-xs text-slate-300">
              <div className="flex justify-between"><span>Attention stability</span><span>{dwi.components.attentionStability}</span></div>
              <div className="flex justify-between"><span>Recovery capacity</span><span>{dwi.components.recoveryCapacity}</span></div>
              <div className="flex justify-between"><span>Habit strength</span><span>{dwi.components.habitStrength}</span></div>
              <div className="flex justify-between"><span>Sleep hygiene</span><span>{dwi.components.sleepHygiene}</span></div>
              <div className="flex justify-between"><span>Dopamine balance</span><span>{dwi.components.dopamineBalance}</span></div>
            </div>
          </div>
          <div className="rounded-2xl bg-white/5 p-4"><div className="flex justify-between text-sm"><span className="text-slate-300">Switching Penalty Burden Index</span><Badge tone="amber">SPBI</Badge></div><p className="mt-3 text-3xl font-semibold text-white">{spbi.spbi}</p><p className="mt-2 text-sm text-slate-400">{spbi.burdenLabel}</p></div>
          <div className="rounded-2xl bg-white/5 p-4"><div className="flex justify-between text-sm"><span className="text-slate-300">Adaptive Dopamine Regulation</span><Badge tone="rose">ADR</Badge></div><p className="mt-3 text-3xl font-semibold text-white">{adr.adrIndex}</p><p className="mt-2 text-sm text-slate-400">{adr.regulationState}</p></div>
          <div className="rounded-2xl bg-white/5 p-4"><div className="flex justify-between text-sm"><span className="text-slate-300">Digital Wellness Risk</span><Badge tone="cyan">Predictive</Badge></div><p className="mt-3 text-3xl font-semibold text-white">{risk.riskScore}/100</p><p className="mt-2 text-sm text-slate-400">{risk.riskTier} risk tier</p></div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5"><p className="text-sm text-slate-400">Attention Capital Theory</p><p className="mt-3 text-lg font-semibold text-white">{acf.title}</p><p className="mt-2 text-sm leading-6 text-slate-300">{acf.description}</p></div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5"><p className="text-sm text-slate-400">NHRE</p><p className="mt-3 text-lg font-semibold text-white">{nhre.rewiringEffect}/100</p><p className="mt-2 text-sm leading-6 text-slate-300">{nhre.nextAction}</p></div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5"><p className="text-sm text-slate-400">Predictive attention decay</p><p className="mt-3 text-lg font-semibold text-white">{attentionDecay.projectedAttentionAt30Days}</p><p className="mt-2 text-sm leading-6 text-slate-300">{attentionDecay.decayLabel}. Burnout risk {attentionDecay.burnoutRisk}/100; escalation risk {attentionDecay.addictionEscalationRisk}/100. The digital twin projects {twin.projectedAttentionInSixMonths} six-month attention resilience.</p></div>
      </div>

      <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
        <p className="text-sm text-slate-400">Novelty vs Prior Work</p>
        <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-950/70 text-slate-200">
              <tr>
                <th className="px-4 py-3 font-medium">Work</th>
                <th className="px-4 py-3 font-medium">Monitoring</th>
                <th className="px-4 py-3 font-medium">Intervention</th>
                <th className="px-4 py-3 font-medium">Attention Capital</th>
                <th className="px-4 py-3 font-medium">SPBI</th>
                <th className="px-4 py-3 font-medium">Neuroplastic Rewiring</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 bg-slate-950/40 text-slate-300">
              <tr><td className="px-4 py-3">Screen Time Apps</td><td className="px-4 py-3">✓</td><td className="px-4 py-3">✗</td><td className="px-4 py-3">✗</td><td className="px-4 py-3">✗</td><td className="px-4 py-3">✗</td></tr>
              <tr><td className="px-4 py-3">Digital Wellness Literature</td><td className="px-4 py-3">Partial</td><td className="px-4 py-3">Partial</td><td className="px-4 py-3">✗</td><td className="px-4 py-3">✗</td><td className="px-4 py-3">✗</td></tr>
              <tr><td className="px-4 py-3">NeuroFlow-CAH Framework</td><td className="px-4 py-3">✓</td><td className="px-4 py-3">✓</td><td className="px-4 py-3">✓</td><td className="px-4 py-3">✓</td><td className="px-4 py-3">✓</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
        <p className="text-sm text-slate-400">Proposition 1</p>
        <p className="mt-3 text-sm leading-7 text-slate-300">Under decreasing SPBI and increasing Attention Capital, DWI is monotonically increasing.</p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm text-slate-400">Simulated Results</p>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <div className="rounded-2xl bg-slate-950/60 p-3">DWI improves over 8 weeks in the synthetic cohort.</div>
            <div className="rounded-2xl bg-slate-950/60 p-3">SPBI decreases as intervention exposure increases.</div>
            <div className="rounded-2xl bg-slate-950/60 p-3">Attention Capital compounds over time as weekly attention investments accrue.</div>
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm text-slate-400">Attention Capital Optimization Problem</p>
          <p className="mt-3 text-sm leading-7 text-slate-300">Maximize DWI subject to a limited attention budget, bounded switching cost, and finite recovery capacity.</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm text-slate-400">Contribution statement</p>
          <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-300">
            {contributions.map((item) => (
              <li key={item} className="rounded-2xl border border-white/10 bg-slate-950/60 p-3">{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm text-slate-400">Evaluation protocol</p>
          <p className="mt-3 text-sm leading-7 text-slate-300">{evaluation.studyDesign}</p>
          <div className="mt-4">
            <p className="text-xs uppercase tracking-[0.25em] text-cyan-200/80">Metrics</p>
            <div className="mt-3 grid gap-2 text-sm text-slate-300">
              {evaluation.metrics.map((metric) => <div key={metric} className="rounded-2xl bg-slate-950/60 p-3">{metric}</div>)}
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs uppercase tracking-[0.25em] text-amber-200/80">Experiments</p>
            <div className="mt-3 space-y-2 text-sm text-slate-300">
              {evaluation.experiments.map((experiment) => <div key={experiment} className="rounded-2xl bg-slate-950/60 p-3">{experiment}</div>)}
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs uppercase tracking-[0.25em] text-emerald-200/80">Hypotheses</p>
            <div className="mt-3 space-y-2 text-sm text-slate-300">
              {evaluation.hypotheses.map((hypothesis) => <div key={hypothesis} className="rounded-2xl bg-slate-950/60 p-3">{hypothesis}</div>)}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">Weekly ACF compounding</p>
            <span className="text-xs text-cyan-100">Attention returns vs debt</span>
          </div>
          <div className="mt-4 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attentionPortfolio}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="week" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: "#020617", border: "1px solid rgba(255,255,255,0.08)" }} />
                <Area type="monotone" dataKey="capital" stroke="#67e8f9" fill="rgba(103,232,249,0.15)" />
                <Area type="monotone" dataKey="returns" stroke="#34d399" fill="rgba(52,211,153,0.12)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">Longitudinal SPBI analytics</p>
            <span className="text-xs text-amber-100">Fragmentation trend</span>
          </div>
          <div className="mt-4 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={switchingPenaltyTimeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="week" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: "#020617", border: "1px solid rgba(255,255,255,0.08)" }} />
                <Line type="monotone" dataKey="spbi" stroke="#fb7185" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="recoveryTrend" stroke="#34d399" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-400">Neuroplastic Habit Rewiring Graph</p>
          <Badge tone="emerald">NHRG</Badge>
        </div>
        <p className="mt-3 text-sm text-slate-300">Weighted edges model repetition, reinforcement strength, and relapse probability to estimate rewiring velocity over time.</p>
        <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm text-slate-300">
          Rewiring velocity: <span className="text-white">{rewiringVelocity.rewiringVelocity}/100</span> - {rewiringVelocity.rewiringStatus}
        </div>
        <div className="mt-6 relative h-64 overflow-hidden rounded-3xl border border-white/10 bg-slate-950/60">
          <svg viewBox="0 0 100 100" className="h-full w-full">
            {habitGraphEdges.map((edge, index) => {
              const source = habitGraphNodes.find((node) => node.label === edge.source);
              const target = habitGraphNodes.find((node) => node.label === edge.target);
              if (!source || !target) return null;
              return (
                <line
                  key={`${edge.source}-${edge.target}`}
                  x1={source.x}
                  y1={source.y}
                  x2={target.x}
                  y2={target.y}
                  stroke={index % 2 === 0 ? "#67e8f9" : "#34d399"}
                  strokeWidth={1.2 + edge.weight}
                  strokeOpacity={0.8}
                />
              );
            })}
            {habitGraphNodes.map((node) => (
              <g key={node.id}>
                <circle cx={node.x} cy={node.y} r="7" fill="#04111f" stroke="#67e8f9" strokeWidth="1.5" />
                <text x={node.x} y={node.y - 10} textAnchor="middle" className="fill-slate-200 text-[4px]">{node.label}</text>
                <text x={node.x} y={node.y + 12} textAnchor="middle" className="fill-cyan-100 text-[4px]">{node.strength}</text>
              </g>
            ))}
          </svg>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          {habitGraphNodes.map((node) => (
            <div key={node.id} className="rounded-2xl bg-slate-950/60 p-3">
              <p className="text-xs text-slate-400">{node.nodeType}</p>
              <p className="mt-1 text-sm font-medium text-white">{node.label}</p>
              <p className="mt-2 text-xs text-cyan-100">Strength {node.strength}/100</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-3xl border border-cyan-300/20 bg-cyan-400/10 p-5">
        <div className="flex items-center justify-between text-sm text-cyan-50">
          <span>Attention Capital growth</span>
          <span>{cah.equilibriumState === "stable" ? "Compound mode" : "Recovery mode"}</span>
        </div>
        <div className="mt-3">
          <ProgressBar value={cah.dwi} />
        </div>
      </div>
    </GlassCard>
  );
}
