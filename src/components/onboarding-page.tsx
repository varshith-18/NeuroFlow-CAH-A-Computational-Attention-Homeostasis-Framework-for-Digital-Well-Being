"use client";

import { useMemo, useState } from "react";
import { Badge, GlassCard, ProgressBar, SectionHeading } from "@/components/ui";
import { generateWellnessPlan } from "@/lib/recommendations";
import { onboardingSchema } from "@/lib/validators";

const steps = ["Habits", "Sleep", "Focus", "Goals"];

export function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ screenTimeHours: 5.5, focusStruggle: 7, sleepQuality: 4, socialDependency: 7, overthinkingLevel: 8, goals: "Reduce distraction and build calmer digital habits." });
  const [submitted, setSubmitted] = useState(false);

  const plan = useMemo(() => generateWellnessPlan(form), [form]);

  const update = (key: keyof typeof form, value: string | number) => setForm((prev) => ({ ...prev, [key]: value }));

  async function submit() {
    onboardingSchema.parse(form);
    await fetch("/api/onboarding", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-[#04111f] px-6 py-10 text-white md:px-10">
      <div className="mx-auto max-w-5xl">
        <Badge>Personalized onboarding</Badge>
        <h1 className="mt-4 text-4xl font-semibold md:text-6xl">Build your digital wellness baseline.</h1>
        <p className="mt-4 max-w-2xl text-slate-300">This assessment powers the Attention Health Profile, NeuroFlow score, and habit rewiring plan.</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>Step {step + 1} of {steps.length}</span>
              <span>{steps[step]}</span>
            </div>
            <div className="mt-3"><ProgressBar value={((step + 1) / steps.length) * 100} /></div>
            <div className="mt-6 space-y-5">
              <label className="block text-sm text-slate-300">Screen time hours
                <input type="range" min="0" max="16" step="0.5" value={form.screenTimeHours} onChange={(e) => update("screenTimeHours", Number(e.target.value))} className="mt-2 w-full" />
                <div className="mt-1 text-white">{form.screenTimeHours} hours/day</div>
              </label>
              <label className="block text-sm text-slate-300">Focus struggle
                <input type="range" min="1" max="10" value={form.focusStruggle} onChange={(e) => update("focusStruggle", Number(e.target.value))} className="mt-2 w-full" />
                <div className="mt-1 text-white">{form.focusStruggle}/10</div>
              </label>
              <label className="block text-sm text-slate-300">Sleep quality
                <input type="range" min="1" max="10" value={form.sleepQuality} onChange={(e) => update("sleepQuality", Number(e.target.value))} className="mt-2 w-full" />
                <div className="mt-1 text-white">{form.sleepQuality}/10</div>
              </label>
              <label className="block text-sm text-slate-300">Social dependency
                <input type="range" min="1" max="10" value={form.socialDependency} onChange={(e) => update("socialDependency", Number(e.target.value))} className="mt-2 w-full" />
                <div className="mt-1 text-white">{form.socialDependency}/10</div>
              </label>
              <label className="block text-sm text-slate-300">Overthinking level
                <input type="range" min="1" max="10" value={form.overthinkingLevel} onChange={(e) => update("overthinkingLevel", Number(e.target.value))} className="mt-2 w-full" />
                <div className="mt-1 text-white">{form.overthinkingLevel}/10</div>
              </label>
              <label className="block text-sm text-slate-300">Goals
                <textarea value={form.goals} onChange={(e) => update("goals", e.target.value)} className="mt-2 min-h-28 w-full rounded-3xl border border-white/10 bg-white/5 p-4 text-white outline-none" />
              </label>
            </div>
            <div className="mt-6 flex gap-3"><button onClick={() => setStep((s) => Math.max(0, s - 1))} className="rounded-full border border-white/15 px-5 py-3 text-sm">Back</button><button onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))} className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950">Next</button><button onClick={submit} className="rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950">Finish assessment</button></div>
            {submitted ? <p className="mt-4 text-sm text-emerald-300">Assessment saved. Your onboarding baseline is ready.</p> : null}
          </GlassCard>

          <div className="space-y-6">
            <GlassCard className="p-6">
              <SectionHeading eyebrow="Personalized output" title="Digital Wellness Score" />
              <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl bg-white/5 p-4"><p className="text-slate-400">Attention risk</p><p className="mt-2 text-2xl font-semibold">{plan.switchingPenalty}</p></div>
                <div className="rounded-2xl bg-white/5 p-4"><p className="text-slate-400">Dopamine overload</p><p className="mt-2 text-2xl font-semibold">{plan.dopamineOverload}</p></div>
                <div className="rounded-2xl bg-white/5 p-4"><p className="text-slate-400">Sleep risk</p><p className="mt-2 text-2xl font-semibold">{plan.sleepRisk}</p></div>
                <div className="rounded-2xl bg-white/5 p-4"><p className="text-slate-400">Profile</p><p className="mt-2 text-base font-semibold">{plan.attentionHealthProfile}</p></div>
              </div>
            </GlassCard>
            <GlassCard className="p-6">
              <SectionHeading eyebrow="Your plan" title="Suggested rewiring loop" />
              <ul className="mt-5 space-y-3 text-sm text-slate-200">
                {plan.plan.map((item) => <li key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4">{item}</li>)}
              </ul>
            </GlassCard>
          </div>
        </div>
      </div>
    </main>
  );
}
