import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, Edit3, Award, BookHeart, ArrowUpRight, Sparkles } from "lucide-react";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Your profile — DISHA" },
      { name: "description", content: "Your anonymous identity, badges, streaks, and saved resources on DISHA." },
      { property: "og:title", content: "Your DISHA profile" },
      { property: "og:description", content: "An anonymous corner of the internet that remembers you kindly." },
    ],
  }),
  component: Profile,
});

const U = (id: string, w = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const badges = [
  { t: "7-day streak", tint: "var(--coral)" },
  { t: "First journal", tint: "var(--mint)" },
  { t: "Community helper", tint: "var(--lavender)" },
  { t: "Deep breath", tint: "var(--butter)" },
];

const activity = [
  { t: "Journaled 'a small good thing'", d: "Yesterday · Mood: gentle sun" },
  { t: "Booked a session with Dr. Riya", d: "3 days ago · Confirmed for Sat" },
  { t: "Saved article: Exam season toolkit", d: "5 days ago" },
  { t: "Joined room: Late-night thoughts", d: "1 week ago · Anonymous" },
];

function Profile() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container-editorial py-12">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left column */}
          <aside className="lg:col-span-4">
            <div className="rounded-[2rem] border border-border bg-card p-8">
              <div className="relative">
                <div className="h-24 w-24 rounded-full overflow-hidden border-4 border-background shadow-lg">
                  <img src={U("photo-1531123897727-8f129e1688ce")} alt="" className="w-full h-full object-cover" />
                </div>
                <button className="absolute -bottom-1 left-16 grid place-items-center h-8 w-8 rounded-full bg-primary text-primary-foreground shadow">
                  <Camera className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-5 font-display text-3xl">Quiet Fox 🦊</div>
              <div className="text-sm text-muted-foreground">Your anonymous name on DISHA</div>
              <button className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-secondary">
                <Edit3 className="h-3.5 w-3.5" /> Edit identity
              </button>

              <dl className="mt-8 grid grid-cols-3 gap-3 text-center">
                {[["27", "days"], ["14", "journals"], ["6", "sessions"]].map(([n, l]) => (
                  <div key={l} className="rounded-2xl bg-secondary py-4">
                    <div className="font-display text-2xl">{n}</div>
                    <div className="text-[11px] uppercase tracking-widest text-muted-foreground">{l}</div>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 rounded-[2rem] border border-border bg-card p-8">
              <div className="flex items-center gap-2"><Award className="h-4 w-4" /><span className="eyebrow">Badges</span></div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {badges.map((b) => (
                  <div key={b.t} className="rounded-2xl p-4" style={{ background: `color-mix(in oklab, ${b.tint} 45%, var(--cream))` }}>
                    <Sparkles className="h-4 w-4" />
                    <div className="mt-2 font-semibold text-sm">{b.t}</div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Right column */}
          <section className="lg:col-span-8 space-y-8">
            <div className="rounded-[2rem] border border-border bg-card p-8">
              <div className="flex items-center justify-between">
                <div>
                  <span className="eyebrow">This week</span>
                  <h1 className="mt-2 font-display text-4xl md:text-5xl">Small wins add up.</h1>
                </div>
                <Link to="/journal" className="hidden sm:inline-flex items-center gap-1 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold">
                  Journal today <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-8 grid grid-cols-7 gap-2">
                {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => {
                  const filled = [0, 1, 3, 4, 5].includes(i);
                  return (
                    <div key={i} className="flex flex-col items-center gap-2">
                      <div className={`h-16 rounded-2xl w-full ${filled ? "bg-[color:var(--coral)]" : "bg-secondary"}`} style={{ height: filled ? `${40 + i * 8}px` : "24px" }} />
                      <div className="text-xs text-muted-foreground">{d}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[2rem] border border-border bg-card p-8">
              <div className="flex items-center gap-2 mb-6"><BookHeart className="h-4 w-4" /><span className="eyebrow">Recent activity</span></div>
              <ul className="divide-y divide-border">
                {activity.map((a) => (
                  <li key={a.t} className="py-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="font-medium truncate">{a.t}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{a.d}</div>
                    </div>
                    <button className="text-sm font-semibold shrink-0">View</button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2rem] p-8 bg-[color:var(--mint)]/40">
              <span className="eyebrow">Coming up</span>
              <h3 className="mt-3 font-display text-3xl">Session with Dr. Riya Bansal · Saturday, 5:00pm</h3>
              <p className="mt-2 text-muted-foreground">A 45-minute video session. You can reschedule up to 12 hours before.</p>
              <div className="mt-5 flex gap-3">
                <button className="rounded-full bg-[color:var(--ink)] text-[color:var(--cream)] px-5 py-2.5 text-sm font-semibold">Join room</button>
                <button className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold">Reschedule</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
