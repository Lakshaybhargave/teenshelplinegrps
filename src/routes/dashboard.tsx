import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Home, MessageCircle, ShoppingBag, Calendar, Bell, Search, Settings, LogOut, TrendingUp, Sparkles, ArrowUpRight, CheckCircle2, Video, Sun, Moon, Cloud } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Your DISHA · Dashboard" },
      { name: "description", content: "Your appointments, mood, journal streaks and community activity in one calm place." },
      { property: "og:title", content: "Your DISHA · Dashboard" },
      { property: "og:description", content: "Your appointments, mood, journal streaks and community activity." },
    ],
  }),
  component: Dashboard,
});

const U = (id: string, w = 400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const nav = [
  { i: Home, l: "Home", active: true },
  { i: MessageCircle, l: "Community" },
  { i: Calendar, l: "Sessions" },
  { i: Sparkles, l: "Journal" },
  { i: ShoppingBag, l: "Shop" },
  { i: Bell, l: "Alerts" },
  { i: Settings, l: "Settings" },
];

function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border bg-card min-h-screen sticky top-0">
          <Link to="/" className="flex items-center gap-2 px-6 h-16 border-b border-border">
            <span className="grid place-items-center h-8 w-8 rounded-full bg-primary text-primary-foreground"><Heart className="h-3.5 w-3.5 fill-current"/></span>
            <span className="font-display text-2xl">disha</span>
          </Link>
          <nav className="p-3 space-y-1">
            {nav.map((n) => (
              <a key={n.l} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium ${n.active ? "bg-primary text-primary-foreground" : "hover:bg-secondary text-foreground/80"}`}>
                <n.i className="h-4 w-4"/>{n.l}
              </a>
            ))}
          </nav>
          <div className="mt-auto p-4 border-t border-border">
            <Link to="/crisis" className="flex items-center gap-2 rounded-2xl bg-[color:var(--coral)] text-white px-4 py-3 text-sm font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse"/>Need help now
            </Link>
            <Link to="/" className="mt-3 flex items-center gap-2 px-3 py-2 text-xs text-muted-foreground">
              <LogOut className="h-3.5 w-3.5"/>Back to site
            </Link>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 min-w-0">
          {/* topbar */}
          <div className="h-16 border-b border-border flex items-center justify-between px-6 sticky top-0 bg-background/85 backdrop-blur-xl z-20">
            <div className="flex items-center gap-2 rounded-full bg-secondary/60 px-4 py-2 w-full max-w-md">
              <Search className="h-4 w-4 text-muted-foreground"/>
              <input placeholder="Search sessions, articles, posts…" className="flex-1 bg-transparent text-sm focus:outline-none"/>
            </div>
            <div className="flex items-center gap-3">
              <button className="grid place-items-center h-9 w-9 rounded-full border border-border relative">
                <Bell className="h-4 w-4"/>
                <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[color:var(--coral)]"/>
              </button>
              <img src={U("photo-1494790108377-be9c29b29330", 100)} className="h-9 w-9 rounded-full object-cover" alt=""/>
            </div>
          </div>

          <main className="p-6 md:p-10 space-y-8">
            {/* Greeting */}
            <div className="flex items-end justify-between flex-wrap gap-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Thursday · a soft morning</div>
                <h1 className="mt-2 font-display text-5xl md:text-6xl leading-[1] tracking-tight">
                  Hey Devika. <em className="italic">Gentle</em> start.
                </h1>
              </div>
              <div className="flex items-center gap-2">
                <button className="rounded-full bg-primary text-primary-foreground text-sm font-semibold px-5 py-2.5">Log today's mood</button>
                <button className="rounded-full border border-border text-sm font-semibold px-5 py-2.5">Write reflection</button>
              </div>
            </div>

            {/* Bento */}
            <div className="grid gap-4 lg:grid-cols-6">
              {/* Next session */}
              <div className="lg:col-span-4 rounded-3xl border border-border bg-card p-6 flex flex-col md:flex-row items-start gap-6">
                <img src={U("photo-1580489944761-15a19d654956", 400)} className="h-24 w-24 rounded-2xl object-cover" alt=""/>
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Next session</div>
                  <div className="mt-1 font-display text-3xl leading-tight">Today, 8:15 pm — with Farah Qureshi</div>
                  <p className="text-sm text-muted-foreground mt-2">Video · 50 min · Focus this week: sleep anxiety.</p>
                  <div className="mt-4 flex gap-2">
                    <button className="rounded-full bg-primary text-primary-foreground text-sm font-semibold px-4 py-2 inline-flex items-center gap-1.5"><Video className="h-3.5 w-3.5"/>Join</button>
                    <button className="rounded-full border border-border text-sm font-semibold px-4 py-2">Reschedule</button>
                  </div>
                </div>
              </div>

              {/* Mood today */}
              <div className="lg:col-span-2 rounded-3xl border border-border bg-[color:var(--butter)]/60 p-6">
                <div className="text-xs uppercase tracking-widest">Today's mood</div>
                <div className="mt-4 flex items-center gap-3">
                  <div className="grid place-items-center h-14 w-14 rounded-2xl bg-[color:var(--ink)] text-[color:var(--cream)]"><Cloud className="h-6 w-6"/></div>
                  <div>
                    <div className="font-display text-3xl leading-none">Steady</div>
                    <div className="text-xs text-[color:var(--ink)]/60 mt-1">3-day streak up</div>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-14 gap-1">
                  {Array.from({ length: 28 }).map((_, i) => (
                    <div key={i} className="aspect-square rounded-md" style={{ background: ["var(--mint)","var(--butter)","var(--lavender)","var(--coral)"][i%4], opacity: 0.6 + ((i%4)*0.1) }}/>
                  ))}
                </div>
              </div>

              {/* Streak */}
              <div className="lg:col-span-2 rounded-3xl border border-border bg-card p-6">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Journal streak</div>
                <div className="mt-3 font-display text-7xl">47</div>
                <div className="mt-1 text-sm text-muted-foreground">days in a row</div>
                <div className="mt-5 h-1.5 rounded-full bg-secondary overflow-hidden"><div className="h-full w-[68%] bg-[color:var(--coral)]"/></div>
                <div className="mt-2 text-xs text-muted-foreground">Longest: 68 days</div>
              </div>

              {/* Insights */}
              <div className="lg:col-span-2 rounded-3xl border border-border bg-card p-6">
                <div className="text-xs uppercase tracking-widest text-muted-foreground inline-flex items-center gap-1.5"><TrendingUp className="h-3.5 w-3.5"/>This month</div>
                <ul className="mt-4 space-y-3 text-sm">
                  {[
                    ["Sleep", "avg 7h 12m", "+42m"],
                    ["Sessions", "3 kept", "1 rescheduled"],
                    ["Community", "12 replies given", ""],
                  ].map(([a,b,c]) => (
                    <li key={a} className="flex items-center justify-between">
                      <span className="text-muted-foreground">{a}</span>
                      <span className="text-right"><span className="font-semibold">{b}</span> <span className="text-xs text-[color:var(--teal)]">{c}</span></span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Suggested */}
              <div className="lg:col-span-2 rounded-3xl border border-border bg-[color:var(--lavender)]/30 p-6">
                <div className="text-xs uppercase tracking-widest inline-flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5"/>Suggested for today</div>
                <div className="mt-3 font-display text-2xl leading-tight">A 6-minute walk without your phone.</div>
                <p className="mt-2 text-sm text-[color:var(--ink)]/70">Based on the last three "wired" evenings.</p>
                <button className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[color:var(--ink)] text-[color:var(--cream)] text-xs font-semibold px-4 py-2">Mark done <CheckCircle2 className="h-3.5 w-3.5"/></button>
              </div>
            </div>

            {/* Community + articles */}
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="lg:col-span-2 rounded-3xl border border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <div className="font-display text-2xl">From your rooms</div>
                  <Link to="/community" className="text-xs font-semibold inline-flex items-center gap-1.5">Open community <ArrowUpRight className="h-3.5 w-3.5"/></Link>
                </div>
                <ul className="mt-4 divide-y divide-border">
                  {[
                    { r: "#anxiety", t: "Tiny thing that helped a client this week…", a: "Farah Qureshi", meta: "1.2k likes" },
                    { r: "#exam-stress", t: "Two months to boards. Sleeping 4 hours…", a: "Anonymous", meta: "428 replies" },
                    { r: "#friendships", t: "Made up with my best friend after a year", a: "arjun.k", meta: "3.1k likes" },
                  ].map((p) => (
                    <li key={p.t} className="py-4 flex items-start gap-3">
                      <div className="text-xs text-muted-foreground w-24 shrink-0">{p.r}</div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm truncate">{p.t}</div>
                        <div className="text-xs text-muted-foreground">by {p.a} · {p.meta}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6">
                <div className="font-display text-2xl">Reading list</div>
                <ul className="mt-4 space-y-4">
                  {[
                    { t: "The quiet epidemic of 'I'm fine, actually.'", r: "14 min" },
                    { t: "How to talk to your parents about therapy", r: "6 min" },
                    { t: "A 15-min wind-down before board exams", r: "4 min" },
                  ].map((a) => (
                    <li key={a.t} className="flex items-start gap-3">
                      <div className="h-2 w-2 mt-2 rounded-full bg-[color:var(--coral)]"/>
                      <div>
                        <div className="text-sm">{a.t}</div>
                        <div className="text-xs text-muted-foreground">{a.r}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
