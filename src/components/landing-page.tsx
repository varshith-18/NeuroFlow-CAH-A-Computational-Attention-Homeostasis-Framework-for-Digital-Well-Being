"use client";

import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Flame, LockKeyhole, MoonStar, Sparkles, Waves } from "lucide-react";
import { Badge, GlassCard, PrimaryButton, SecondaryButton, SectionHeading } from "@/components/ui";
import { AttentionWalletSection, DigitalWellnessScoreCard, NeuroplasticityRewiringMap, SwitchingPenaltyCalculator } from "@/components/attention-intelligence";
import { ResearchFrameworkPanel } from "@/components/research-framework";
import { attentionTrend, dopamineExposure, featureHighlights, pricingTiers, testimonials } from "@/lib/mock-data";
import { formatMinutes } from "@/lib/utils";

const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } };

export function LandingPage() {
  return (
    <main className="relative overflow-hidden bg-[#04111f] text-white">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at top left, rgba(34,211,238,0.18), transparent 28%), radial-gradient(circle at 80% 20%, rgba(56,189,248,0.16), transparent 24%), radial-gradient(circle at 20% 80%, rgba(16,185,129,0.14), transparent 24%)",
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ backgroundImage: "linear-gradient(90deg, transparent 0%, rgba(103,232,249,0.6) 50%, transparent 100%)" }}
      />

      <section className="relative mx-auto max-w-7xl px-6 pb-16 pt-6 md:px-10">
        <header className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-cyan-200/80">NeuroFlow</p>
            <p className="text-sm text-slate-300">AI Digital Wellness Companion</p>
          </div>
          <div className="hidden gap-2 md:flex">
            <Badge>Attention Wallet</Badge>
            <Badge tone="emerald">Dopamine Balance</Badge>
          </div>
        </header>

        <div className="grid gap-10 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-8">
            <motion.div variants={item}>
              <Badge>Rewire your attention. Reclaim your mind.</Badge>
            </motion.div>
            <motion.h1 variants={item} className="max-w-4xl text-5xl font-semibold tracking-tight md:text-7xl">
              Your focus portfolio, switching penalty, and brain recovery all in one digital wellness OS.
            </motion.h1>
            <motion.p variants={item} className="max-w-2xl text-lg leading-8 text-slate-300">
              NeuroFlow turns attention into a measurable currency, detects switching penalty, balances dopamine overload, and guides users through neuroplasticity-driven behavior redesign.
            </motion.p>
            <motion.div variants={item} className="flex flex-wrap gap-3">
              <PrimaryButton>Launch demo</PrimaryButton>
              <SecondaryButton>See product tour</SecondaryButton>
            </motion.div>
            <motion.div variants={item} className="grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">AI Coach with personalized habit rewiring</div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Attention Wallet + switching penalty detector</div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Sleep, downtime, and detox orchestration</div>
            </motion.div>
          </motion.div>

          <motion.div variants={stagger} initial="hidden" animate="show" className="relative">
            <GlassCard className="relative overflow-hidden border-cyan-300/20 bg-slate-950/70 p-0">
              <div className="border-b border-white/10 px-6 py-4">
                <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/80">Attention Wallet</p>
                <div className="mt-3 flex items-end justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Today&apos;s balance</p>
                    <p className="text-5xl font-semibold text-white">63</p>
                  </div>
                  <Badge tone="emerald">+15 earned</Badge>
                </div>
              </div>
              <div className="space-y-5 px-6 py-6">
                <div className="rounded-2xl bg-white/5 p-4">
                  <div className="flex items-center justify-between text-sm text-slate-300"><span>Spent on short-content</span><span>37 coins</span></div>
                  <div className="mt-3 h-2 rounded-full bg-white/10"><div className="h-2 w-[37%] rounded-full" style={{ backgroundImage: "linear-gradient(90deg, #fb7185 0%, #fdba74 100%)" }} /></div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Focus streak", value: "12d", icon: Sparkles },
                    { label: "Brain recovery", value: "44%", icon: MoonStar },
                    { label: "Switching loss", value: formatMinutes(47), icon: Flame },
                    { label: "Deep work", value: "3 blocks", icon: BrainCircuit },
                  ].map(({ label, value, icon: Icon }) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <Icon className="h-5 w-5 text-cyan-200" />
                      <p className="mt-6 text-sm text-slate-400">{label}</p>
                      <p className="text-xl font-semibold">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
            <div className="absolute -bottom-4 -right-4 hidden rounded-3xl border border-cyan-300/20 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-50 backdrop-blur md:block">
              Brain needs rest now: suggested downtime in 12 minutes
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 py-8 md:px-10">
        <div className="grid gap-6 lg:grid-cols-2">
          <AttentionWalletSection />
          <DigitalWellnessScoreCard />
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 py-8 md:px-10">
        <div className="grid gap-6 lg:grid-cols-2">
          <SwitchingPenaltyCalculator />
          <NeuroplasticityRewiringMap />
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 py-8 md:px-10">
        <ResearchFrameworkPanel />
      </section>

      <section className="relative mx-auto max-w-7xl px-6 py-8 md:px-10">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: "Problem", text: "Current apps show time. NeuroFlow shows behavior cost.", icon: LockKeyhole },
            { title: "Engine", text: "Attention, dopamine, sleep, downtime, and neuroplasticity in one stack.", icon: Waves },
            { title: "Outcome", text: "Users build healthier loops instead of fighting them after the fact.", icon: Sparkles },
          ].map(({ title, text, icon: Icon }) => (
            <GlassCard key={title} className="p-5">
              <Icon className="h-6 w-6 text-cyan-200" />
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 py-24 md:px-10">
        <SectionHeading
          eyebrow="Features"
          title="Built like a premium product, not a student tracker"
          description="Every module maps back to digital wellness coursework and behavioral science: attention, switching penalty, dopamine balance, downtime, sleep hygiene, meditation, and habit rewiring."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featureHighlights.map((feature) => (
            <GlassCard key={feature} className="flex items-center justify-between p-5">
              <p className="font-medium">{feature}</p>
              <ArrowRight className="h-4 w-4 text-cyan-200" />
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="relative mx-auto grid max-w-7xl gap-6 px-6 pb-24 md:grid-cols-[0.95fr_1.05fr] md:px-10">
        <GlassCard className="overflow-hidden p-6">
          <SectionHeading eyebrow="Analytics" title="Attention health at a glance" />
          <div className="mt-6 space-y-4">
            {attentionTrend.map((item) => (
              <div key={item.day} className="grid grid-cols-[52px_1fr_52px] items-center gap-4 text-sm">
                <span className="text-slate-400">{item.day}</span>
                <div className="h-3 rounded-full bg-white/10">
                  <div className="h-3 rounded-full" style={{ width: `${item.score}%`, backgroundImage: "linear-gradient(90deg, #67e8f9 0%, #34d399 100%)" }} />
                </div>
                <span className="text-right text-white">{item.score}</span>
              </div>
            ))}
          </div>
        </GlassCard>
        <GlassCard className="p-6">
          <SectionHeading eyebrow="Dopamine Dashboard" title="Track overstimulation without shame" />
          <div className="mt-6 grid gap-4 md:grid-cols-[1fr_1fr]">
            <div className="rounded-3xl bg-white/5 p-5">
              <p className="text-sm text-slate-400">Exposure mix</p>
              <div className="mt-4 space-y-3">
                {dopamineExposure.map((entry) => (
                  <div key={entry.label}>
                    <div className="mb-2 flex justify-between text-sm"><span>{entry.label}</span><span>{entry.value}%</span></div>
                    <div className="h-2 rounded-full bg-white/10"><div className="h-2 rounded-full" style={{ width: `${entry.value}%`, backgroundImage: "linear-gradient(90deg, #fb7185 0%, #fdba74 100%)" }} /></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
              <p className="text-sm text-slate-400">Brain recovery score</p>
              <p className="mt-4 text-5xl font-semibold text-white">44</p>
              <p className="mt-4 text-sm leading-6 text-slate-300">High stimulation content is elevated. Schedule a 20-minute offline window, then re-enter with a deep work target.</p>
            </div>
          </div>
        </GlassCard>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-24 md:px-10">
        <SectionHeading eyebrow="Social proof" title="Feels premium, calming, and a little addictive in the right way" />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {testimonials.map((t) => (
            <GlassCard key={t.name} className="p-6">
              <p className="text-sm leading-7 text-slate-200">“{t.quote}”</p>
              <p className="mt-6 text-sm text-cyan-200">{t.name}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-24 md:px-10">
        <SectionHeading eyebrow="Pricing" title="Designed for individuals, cohorts, and campus pilots" />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <GlassCard key={tier.name} className="flex flex-col p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">{tier.name}</p>
              <p className="mt-4 text-4xl font-semibold">{tier.price}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{tier.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-cyan-300" />{feature}</li>
                ))}
              </ul>
              <div className="mt-auto pt-6"><PrimaryButton>Start {tier.name}</PrimaryButton></div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-5xl px-6 pb-28 text-center md:px-10">
        <GlassCard className="overflow-hidden border-cyan-300/20 px-6 py-12 md:px-12" style={{ backgroundImage: "linear-gradient(135deg, rgba(34,211,238,0.15) 0%, rgba(16,185,129,0.1) 100%)" }}>
          <p className="text-xs uppercase tracking-[0.4em] text-cyan-100/80">Ready for launch</p>
          <h2 className="mt-4 text-4xl font-semibold md:text-6xl">Rewire your attention with NeuroFlow.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-200 md:text-base">A production-ready digital wellness SaaS scaffold with auth, analytics, AI coach flows, Prisma schema, and a polished landing experience.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3"><PrimaryButton>Get started</PrimaryButton><SecondaryButton>View dashboard</SecondaryButton></div>
        </GlassCard>
      </section>
    </main>
  );
}
