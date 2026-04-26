import { SectionHeading, GlassCard } from "@/components/ui";
import { adminStats } from "@/lib/mock-data";

export function AdminPage() {
  return (
    <main className="min-h-screen bg-[#04111f] px-6 py-10 text-white md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Admin" title="NeuroFlow operator dashboard" description="Monitor cohorts, prompt behavior, manage AI systems, and inspect product health." />
        <div className="mt-8 grid gap-4 md:grid-cols-4">{adminStats.map((stat) => <GlassCard key={stat.label} className="p-5"><p className="text-xs uppercase tracking-[0.2em] text-slate-400">{stat.label}</p><p className="mt-3 text-3xl font-semibold">{stat.value}</p></GlassCard>)}</div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <GlassCard className="p-6"><h3 className="text-lg font-semibold">AI prompt controls</h3><p className="mt-3 text-sm text-slate-300">Adjust wellness coach tone, detox intensity, and intervention thresholds without redeploying the app.</p></GlassCard>
          <GlassCard className="p-6"><h3 className="text-lg font-semibold">Feature management</h3><p className="mt-3 text-sm text-slate-300">Toggle experimental modules such as voice stress detection, wearable integrations, and cohort competitions.</p></GlassCard>
        </div>
      </div>
    </main>
  );
}
