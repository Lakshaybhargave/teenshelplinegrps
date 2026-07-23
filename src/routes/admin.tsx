import { createFileRoute } from "@tanstack/react-router";
import { Users, AlertTriangle, ShieldCheck, TrendingUp, Search, Flag } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Panel — DISHA" },
      { name: "description", content: "Trust & safety operations for the DISHA platform." },
      { property: "og:title", content: "DISHA Admin" },
      { property: "og:description", content: "Trust & safety operations dashboard." },
    ],
  }),
  component: Admin,
});

const stats = [
  { i: Users, l: "Active users (7d)", v: "48,214", d: "+12.4%" },
  { i: AlertTriangle, l: "Open safety flags", v: "23", d: "4 high-priority" },
  { i: ShieldCheck, l: "Counselors verified", v: "312", d: "6 pending" },
  { i: TrendingUp, l: "Sessions this month", v: "2,146", d: "+8%" },
];

const flags = [
  { id: "F-2841", room: "Late-night thoughts", type: "Self-harm mention", who: "Quiet Fox", severity: "high", at: "3 min ago" },
  { id: "F-2840", room: "Exam anxiety", type: "Harassment", who: "Bold Kite", severity: "medium", at: "22 min ago" },
  { id: "F-2839", room: "Family feels", type: "Off-topic spam", who: "Warm Otter", severity: "low", at: "1 hr ago" },
  { id: "F-2838", room: "LGBTQ+ safe room", type: "Slur", who: "Anon", severity: "high", at: "2 hr ago" },
  { id: "F-2837", room: "Body & food", type: "Triggering content", who: "Soft Wren", severity: "medium", at: "3 hr ago" },
];

const sevTone: Record<string, string> = {
  high: "bg-[color:var(--coral)]/15 text-[color:var(--coral)]",
  medium: "bg-[color:var(--butter)]/60 text-[color:var(--ink)]",
  low: "bg-secondary text-foreground",
};

const counselors = [
  { name: "Dr. Riya Bansal", city: "Mumbai", status: "verified", cases: 42 },
  { name: "Arjun Rao", city: "Bengaluru", status: "pending", cases: 0 },
  { name: "Fatima Sheikh", city: "Delhi", status: "verified", cases: 61 },
  { name: "Kabir Menon", city: "Kochi", status: "review", cases: 5 },
];

function Admin() {
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container-editorial py-6 flex items-center justify-between gap-4">
          <div>
            <span className="eyebrow">Trust & safety</span>
            <h1 className="mt-1 font-display text-3xl">Admin panel</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input placeholder="Search users, rooms, flags…" className="rounded-full border border-border bg-background pl-9 pr-4 py-2 text-sm w-72" />
            </div>
            <div className="h-9 w-9 rounded-full bg-[color:var(--ink)] text-[color:var(--cream)] grid place-items-center font-semibold text-sm">M</div>
          </div>
        </div>
      </header>

      <div className="container-editorial py-10 space-y-8">
        <section className="grid gap-4 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="rounded-3xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 text-muted-foreground text-sm"><s.i className="h-4 w-4" /> {s.l}</div>
              <div className="mt-3 font-display text-4xl">{s.v}</div>
              <div className="mt-1 text-xs text-muted-foreground">{s.d}</div>
            </div>
          ))}
        </section>

        <section className="rounded-3xl border border-border bg-card overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center gap-2"><Flag className="h-4 w-4 text-[color:var(--coral)]" /><h2 className="font-display text-2xl">Safety queue</h2></div>
            <div className="flex gap-2 text-xs">
              {["All", "High", "Medium", "Low"].map((t, i) => (
                <button key={t} className={`px-3 py-1.5 rounded-full ${i === 0 ? "bg-[color:var(--ink)] text-[color:var(--cream)]" : "bg-secondary"}`}>{t}</button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-secondary/60 text-muted-foreground">
                <tr>
                  {["ID", "Room", "Type", "User", "Severity", "Time", ""].map((h) => (
                    <th key={h} className="text-left font-semibold px-6 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {flags.map((f) => (
                  <tr key={f.id} className="hover:bg-secondary/40">
                    <td className="px-6 py-4 font-mono text-xs">{f.id}</td>
                    <td className="px-6 py-4">{f.room}</td>
                    <td className="px-6 py-4">{f.type}</td>
                    <td className="px-6 py-4">{f.who}</td>
                    <td className="px-6 py-4"><span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${sevTone[f.severity]}`}>{f.severity}</span></td>
                    <td className="px-6 py-4 text-muted-foreground">{f.at}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold">Review</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-6">
            <h2 className="font-display text-2xl">Counselor verification</h2>
            <ul className="mt-5 divide-y divide-border">
              {counselors.map((c) => (
                <li key={c.name} className="py-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="font-medium">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.city} · {c.cases} cases</div>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${c.status === "verified" ? "bg-[color:var(--mint)]/50" : c.status === "pending" ? "bg-[color:var(--butter)]/70" : "bg-[color:var(--coral)]/15 text-[color:var(--coral)]"}`}>
                    {c.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6">
            <h2 className="font-display text-2xl">Platform health</h2>
            <div className="mt-6 space-y-5">
              {[
                ["Avg. counselor response", "4m 12s", 82],
                ["Community sentiment", "+0.71", 71],
                ["Crisis resolution rate", "97.4%", 97],
                ["Weekly journal streak", "63%", 63],
              ].map(([l, v, p]) => (
                <div key={l as string}>
                  <div className="flex justify-between text-sm"><span>{l}</span><span className="font-semibold">{v}</span></div>
                  <div className="mt-2 h-2 rounded-full bg-secondary overflow-hidden">
                    <div className="h-full bg-[color:var(--teal)]" style={{ width: `${p}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
