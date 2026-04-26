import { cn } from "@/lib/utils";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

export function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="space-y-3">
      {eyebrow ? <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">{eyebrow}</p> : null}
      <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</h2>
      {description ? <p className="max-w-2xl text-sm leading-7 text-slate-300 md:text-base">{description}</p> : null}
    </div>
  );
}

export function GlassCard({ className, children, style, ...props }: { className?: string; children: ReactNode; style?: CSSProperties } & HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-3xl border border-white/10 bg-white/6 p-6 shadow-[0_24px_120px_rgba(2,6,23,0.4)] backdrop-blur-2xl", className)}
      style={style}
      {...props}
    >
      {children}
    </div>
  );
}

export function Badge({ children, tone = "cyan" }: { children: ReactNode; tone?: "cyan" | "emerald" | "amber" | "rose" }) {
  const toneClasses = {
    cyan: "bg-cyan-400/15 text-cyan-100 ring-cyan-300/20",
    emerald: "bg-emerald-400/15 text-emerald-100 ring-emerald-300/20",
    amber: "bg-amber-400/15 text-amber-100 ring-amber-300/20",
    rose: "bg-rose-400/15 text-rose-100 ring-rose-300/20",
  };
  return <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1", toneClasses[tone])}>{children}</span>;
}

export function MetricCard({ label, value, delta }: { label: string; value: string | number; delta?: string }) {
  return (
    <GlassCard className="p-5">
      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">{label}</p>
      <div className="mt-4 flex items-end justify-between gap-4">
        <div className="text-3xl font-semibold text-white">{value}</div>
        {delta ? <div className="text-xs text-cyan-200">{delta}</div> : null}
      </div>
    </GlassCard>
  );
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-white/10">
      <div
        className="h-full rounded-full"
        style={{
          width: `${Math.max(0, Math.min(100, value))}%`,
          backgroundImage: "linear-gradient(90deg, #67e8f9 0%, #38bdf8 52%, #34d399 100%)",
        }}
      />
    </div>
  );
}

export function PrimaryButton({ children }: { children: ReactNode }) {
  return <button className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-400/20 transition hover:scale-[1.02]">{children}</button>;
}

export function SecondaryButton({ children }: { children: ReactNode }) {
  return <button className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">{children}</button>;
}
