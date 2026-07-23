import { createFileRoute } from "@tanstack/react-router";
import { Eyebrow, Chip } from "@/components/ui-bits";
import { CalendarDays, TrendingUp, Sparkles, Sun, Moon, Cloud, CloudRain, Zap } from "lucide-react";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Mood journal · DISHA" },
      { name: "description", content: "A gentle daily mood tracker with a calendar, insights and reflection prompts." },
      { property: "og:title", content: "Mood journal · DISHA" },
      { property: "og:description", content: "A gentle daily mood tracker." },
    ],
  }),
  component: Journal,
});

const moods = [
  { l: "Bright", c: "var(--butter)", i: Sun },
  { l: "Steady", c: "var(--mint)", i: Cloud },
  { l: "Tender", c: "var(--lavender)", i: Moon },
  { l: "Heavy", c: "var(--teal)", i: CloudRain },
  { l: "Wired", c: "var(--coral)", i: Zap },
];

const daysBack = 84;
const seed = Array.from({ length: daysBack }).map((_, i) => Math.floor(Math.sin(i * 1.3) * 2.5 + 2.5) % 5);

function Journal() {
  const today = new Date();
  return (
    <main className="container-editorial py-12 md:py-16">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Eyebrow>Mood journal</Eyebrow>
          <h1 className="mt-3 font-display text-5xl md:text-7xl leading-[0.95] tracking-tight">
            How is your <em className="italic">weather</em>, today?
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl">Two taps. That's the whole ask.</p>

          <div className="mt-10 grid grid-cols-5 gap-3 max-w-2xl">
            {moods.map((m) => (
              <button key={m.l} className="group rounded-3xl border border-border bg-card p-5 hover:-translate-y-1 transition text-left">
                <div className="h-10 w-10 rounded-2xl grid place-items-center" style={{ background: m.c }}>
                  <m.i className="h-5 w-5 text-[color:var(--ink)]"/>
                </div>
                <div className="mt-4 font-display text-2xl leading-none">{m.l}</div>
              </button>
            ))}
          </div>

          <div className="mt-8 rounded-3xl border border-border bg-card p-6">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Today's prompt</div>
            <div className="mt-2 font-display text-3xl leading-tight">What's one thing that surprised you today — good or bad?</div>
            <textarea rows={4} className="mt-4 w-full bg-secondary/50 rounded-2xl p-4 text-sm focus:outline-none" placeholder="Only you see this."/>
            <div className="mt-3 flex justify-between items-center">
              <div className="text-xs text-muted-foreground">Encrypted · never shared</div>
              <button className="rounded-full bg-primary text-primary-foreground text-sm font-semibold px-5 py-2.5">Save reflection</button>
            </div>
          </div>

          {/* calendar grid */}
          <div className="mt-10">
            <div className="flex items-center justify-between mb-4">
              <div className="font-display text-2xl">Your last 12 weeks</div>
              <Chip>Streak: 47 days</Chip>
            </div>
            <div className="grid grid-cols-12 gap-1.5">
              {seed.map((s, i) => {
                const c = moods[s]?.c ?? "var(--muted)";
                return <div key={i} className="aspect-square rounded-md" style={{ background: c, opacity: 0.85 }}/>
              })}
            </div>
            <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
              12 weeks ago <div className="flex-1 h-px bg-border"/> today
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-3xl border border-border bg-[color:var(--butter)]/60 p-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest"><Sparkles className="h-3.5 w-3.5"/>Pattern</div>
            <div className="mt-3 font-display text-3xl leading-tight">
              Sundays are <em className="italic">heaviest</em> for you.
            </div>
            <p className="mt-3 text-sm text-[color:var(--ink)]/70">Three of the last four Sundays leaned "heavy". Want a Sunday-only wind-down plan?</p>
            <button className="mt-4 rounded-full bg-[color:var(--ink)] text-[color:var(--cream)] text-xs font-semibold px-4 py-2">Try the plan</button>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground"><TrendingUp className="h-3.5 w-3.5"/>This month</div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div><div className="font-display text-4xl">62%</div><div className="text-xs text-muted-foreground">Steady or Bright</div></div>
              <div><div className="font-display text-4xl">14</div><div className="text-xs text-muted-foreground">Reflections written</div></div>
              <div><div className="font-display text-4xl">3</div><div className="text-xs text-muted-foreground">Sessions booked</div></div>
              <div><div className="font-display text-4xl">7h 12m</div><div className="text-xs text-muted-foreground">Avg. sleep</div></div>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground"><CalendarDays className="h-3.5 w-3.5"/>Timeline</div>
            <ul className="mt-4 space-y-4 text-sm">
              {[
                { d: "Mon", t: "Wrote about the biology exam", m: "Wired" },
                { d: "Sun", t: "Argued with dad. Named it.", m: "Heavy" },
                { d: "Sat", t: "Movie with Ananya. Laughed a lot.", m: "Bright" },
                { d: "Fri", t: "Session with Farah", m: "Tender" },
              ].map((it) => (
                <li key={it.t} className="flex gap-3">
                  <div className="text-xs w-8 pt-0.5 text-muted-foreground">{it.d}</div>
                  <div className="flex-1">
                    <div>{it.t}</div>
                    <Chip>{it.m}</Chip>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
