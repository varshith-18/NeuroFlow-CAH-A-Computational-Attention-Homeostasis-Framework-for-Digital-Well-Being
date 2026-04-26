"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BellRing, ShieldAlert, TimerReset, Wallet } from "lucide-react";
import { Badge, GlassCard, MetricCard, ProgressBar, SectionHeading } from "@/components/ui";
import { AttentionWalletSection, DigitalWellnessScoreCard, NeuroplasticityRewiringMap, SwitchingPenaltyCalculator } from "@/components/attention-intelligence";
import { ResearchFrameworkPanel } from "@/components/research-framework";
import { adminStats, attentionTrend, dopamineExposure, dashboardCards, focusSessions, switchingHeatmap } from "@/lib/mock-data";
import { calculateWellnessScores } from "@/lib/scoring";

const scores = calculateWellnessScores({
  appSwitches: 14,
  notificationInterruptions: 8,
  focusMinutes: 180,
  shortContentMinutes: 92,
  sleepScreenMinutes: 74,
  downtimeMinutes: 28,
  habitStreaks: 6,
});

const attentionWallet = [
  { name: "Earned", value: scores.attentionCoins },
  { name: "Spent", value: 100 - scores.attentionCoins },
];

export function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#04111f] text-white">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at top, rgba(34,211,238,0.15), transparent 32%), radial-gradient(circle at 80% 20%, rgba(59,130,246,0.12), transparent 28%)",
        }}
      />
      <section className="relative mx-auto max-w-7xl px-6 py-10 md:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge>NeuroFlow Command Center</Badge>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">Your attention economy, scored in real time.</h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">Monitor switching penalty, dopamine overload, sleep risk, and brain downtime while the AI coach recommends the next healthiest move.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {adminStats.map((stat) => <GlassCard key={stat.label} className="px-4 py-3"><p className="text-xs text-slate-400">{stat.label}</p><p className="mt-2 text-xl font-semibold">{stat.value}</p></GlassCard>)}
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-6 md:px-10">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {dashboardCards.map((card) => <MetricCard key={card.label} label={card.label} value={card.value} delta={card.delta} />)}
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-6 md:px-10">
        <div className="grid gap-6 lg:grid-cols-2">
          <AttentionWalletSection />
          <DigitalWellnessScoreCard />
        </div>
      </section>

      <section className="relative mx-auto grid max-w-7xl gap-6 px-6 pb-6 md:grid-cols-[1.25fr_0.75fr] md:px-10">
        <GlassCard className="p-6">
          <SectionHeading eyebrow="Analytics" title="Weekly attention trends" description="Use the trend line to see if focus is compounding or draining." />
          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attentionTrend}>
                <defs>
                  <linearGradient id="attentionFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#67e8f9" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#67e8f9" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: "#020617", border: "1px solid rgba(255,255,255,0.08)" }} />
                <Area type="monotone" dataKey="score" stroke="#67e8f9" fill="url(#attentionFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
        <GlassCard className="p-6">
          <SectionHeading eyebrow="Attention Wallet" title="Coins spent vs invested" />
          <div className="mt-6 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={attentionWallet} dataKey="value" innerRadius={62} outerRadius={92} paddingAngle={3}>
                  {attentionWallet.map((entry, index) => <Cell key={entry.name} fill={index === 0 ? "#22d3ee" : "#0f172a"} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "#020617", border: "1px solid rgba(255,255,255,0.08)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            <div className="rounded-2xl bg-white/5 p-4"><div className="flex justify-between"><span>Attention Score</span><span>{scores.attentionScore}/100</span></div><div className="mt-3"><ProgressBar value={scores.attentionScore} /></div></div>
            <div className="rounded-2xl bg-white/5 p-4"><div className="flex justify-between"><span>Recovery</span><span>{scores.downtimeScore}/100</span></div><div className="mt-3"><ProgressBar value={scores.downtimeScore} /></div></div>
          </div>
        </GlassCard>
      </section>

      <section className="relative mx-auto grid max-w-7xl gap-6 px-6 pb-6 md:grid-cols-[0.85fr_1.15fr] md:px-10">
        <GlassCard className="p-6">
          <SectionHeading eyebrow="Coach" title="AI intervention suggestions" />
          <div className="mt-5 space-y-4 text-sm text-slate-200">
            {scores.insights.map((insight) => <div key={insight} className="rounded-2xl border border-white/10 bg-white/5 p-4">{insight}</div>)}
          </div>
          <div className="mt-6 rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4 text-sm text-cyan-50">Suggested downtime: 20 minutes. Trigger low stimulation mode before your next deep work block.</div>
        </GlassCard>
        <GlassCard className="p-6">
          <SectionHeading eyebrow="Switching Penalty" title="Lost focus minutes by context shift" />
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={switchingHeatmap}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="hour" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: "#020617", border: "1px solid rgba(255,255,255,0.08)" }} />
                <Bar dataKey="switches" fill="#38bdf8" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-6 md:px-10">
        <div className="grid gap-6 lg:grid-cols-2">
          <SwitchingPenaltyCalculator />
          <NeuroplasticityRewiringMap />
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-6 md:px-10">
        <ResearchFrameworkPanel />
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-12 md:px-10">
        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard className="p-6 lg:col-span-2">
            <SectionHeading eyebrow="Focus Studio" title="Today&apos;s sessions" />
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {focusSessions.map((session) => <div key={session.title} className="rounded-3xl border border-white/10 bg-white/5 p-4"><p className="text-sm text-cyan-200">{session.duration}</p><p className="mt-3 font-semibold">{session.title}</p><p className="mt-2 text-sm text-slate-300">{session.result}</p></div>)}
            </div>
          </GlassCard>
          <GlassCard className="p-6">
            <SectionHeading eyebrow="Risk Signals" title="High stimulation alerts" />
            <div className="mt-6 space-y-4 text-sm">
              <div className="rounded-2xl border border-rose-300/20 bg-rose-400/10 p-4"><div className="flex items-center gap-2"><ShieldAlert className="h-4 w-4 text-rose-200" />Social addiction risk: elevated</div></div>
              <div className="rounded-2xl border border-amber-300/20 bg-amber-400/10 p-4"><div className="flex items-center gap-2"><TimerReset className="h-4 w-4 text-amber-100" />Switching penalty: {scores.switchingPenaltyLost} mins</div></div>
              <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4"><div className="flex items-center gap-2"><Wallet className="h-4 w-4 text-cyan-100" />Attention coins: {scores.attentionCoins}</div></div>
              <div className="rounded-2xl border border-sky-300/20 bg-sky-400/10 p-4"><div className="flex items-center gap-2"><BellRing className="h-4 w-4 text-sky-100" />Notifications muted during focus blocks</div></div>
            </div>
          </GlassCard>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-16 md:px-10">
        <GlassCard className="p-6">
          <SectionHeading eyebrow="Dopamine Dashboard" title="High stimulation exposure" />
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {dopamineExposure.map((item) => <div key={item.label} className="rounded-3xl bg-white/5 p-4"><p className="text-sm text-slate-400">{item.label}</p><p className="mt-4 text-3xl font-semibold">{item.value}%</p></div>)}
          </div>
        </GlassCard>
      </section>
    </main>
  );
}
