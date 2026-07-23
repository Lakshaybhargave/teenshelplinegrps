import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bell, Lock, Globe, Eye, Trash2, Download, LogOut } from "lucide-react";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — DISHA" },
      { name: "description", content: "Control your privacy, notifications, language and data on DISHA." },
      { property: "og:title", content: "Settings — DISHA" },
      { property: "og:description", content: "Privacy and preferences." },
    ],
  }),
  component: Settings,
});

function Toggle({ label, hint, on }: { label: string; hint?: string; on?: boolean }) {
  const [v, setV] = useState(!!on);
  return (
    <div className="flex items-start justify-between gap-6 py-4">
      <div className="min-w-0">
        <div className="font-medium">{label}</div>
        {hint && <div className="text-sm text-muted-foreground mt-0.5">{hint}</div>}
      </div>
      <button
        onClick={() => setV((x) => !x)}
        className={`relative h-6 w-11 rounded-full transition-colors shrink-0 ${v ? "bg-[color:var(--teal)]" : "bg-muted"}`}
        aria-pressed={v}
      >
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${v ? "translate-x-5" : "translate-x-0.5"}`} />
      </button>
    </div>
  );
}

const sections = [
  {
    icon: Lock,
    title: "Privacy",
    items: [
      { label: "Anonymous by default", hint: "Your school and city are never shared with peers.", on: true },
      { label: "Hide me from search", hint: "Even by exact anonymous name.", on: false },
      { label: "Read receipts in DMs", hint: "Only for verified counselors.", on: true },
    ],
  },
  {
    icon: Bell,
    title: "Notifications",
    items: [
      { label: "Daily journal reminder", hint: "8:30pm, gentle.", on: true },
      { label: "Community replies", on: true },
      { label: "Weekly wellness digest", hint: "Every Sunday morning.", on: false },
    ],
  },
  {
    icon: Eye,
    title: "Content",
    items: [
      { label: "Sensitive topic warnings", hint: "Blur posts about self-harm, eating, and grief.", on: true },
      { label: "Show counselor availability", on: true },
    ],
  },
];

function Settings() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container-editorial py-12 max-w-3xl">
        <span className="eyebrow">Settings</span>
        <h1 className="mt-2 font-display text-5xl">Your space, your rules.</h1>
        <p className="mt-3 text-muted-foreground">Everything is private by default. Change what you need.</p>

        <div className="mt-10 space-y-8">
          {sections.map((s) => (
            <section key={s.title} className="rounded-[2rem] border border-border bg-card p-8">
              <div className="flex items-center gap-2">
                <div className="grid place-items-center h-9 w-9 rounded-xl bg-secondary"><s.icon className="h-4 w-4" /></div>
                <h2 className="font-display text-2xl">{s.title}</h2>
              </div>
              <div className="mt-4 divide-y divide-border">
                {s.items.map((i) => <Toggle key={i.label} {...i} />)}
              </div>
            </section>
          ))}

          <section className="rounded-[2rem] border border-border bg-card p-8">
            <div className="flex items-center gap-2">
              <div className="grid place-items-center h-9 w-9 rounded-xl bg-secondary"><Globe className="h-4 w-4" /></div>
              <h2 className="font-display text-2xl">Language & region</h2>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5">
                <span className="text-xs uppercase tracking-widest text-muted-foreground">Language</span>
                <select className="rounded-xl border border-border bg-background px-4 py-3 text-sm">
                  {["English", "हिन्दी", "தமிழ்", "বাংলা", "मराठी", "తెలుగు", "ગુજરાતી", "മലയാളം"].map(l => <option key={l}>{l}</option>)}
                </select>
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs uppercase tracking-widest text-muted-foreground">Time zone</span>
                <select className="rounded-xl border border-border bg-background px-4 py-3 text-sm">
                  <option>India (IST, UTC+5:30)</option>
                </select>
              </label>
            </div>
          </section>

          <section className="rounded-[2rem] border border-border bg-card p-8">
            <h2 className="font-display text-2xl">Your data</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <button className="inline-flex items-center justify-center gap-2 rounded-full border border-border py-3 text-sm font-semibold hover:bg-secondary">
                <Download className="h-4 w-4" /> Export data
              </button>
              <button className="inline-flex items-center justify-center gap-2 rounded-full border border-border py-3 text-sm font-semibold hover:bg-secondary">
                <LogOut className="h-4 w-4" /> Sign out
              </button>
              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--coral)]/15 text-[color:var(--coral)] py-3 text-sm font-semibold">
                <Trash2 className="h-4 w-4" /> Delete account
              </button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Deleting removes your journals, community posts and session history. Counselor case notes are kept for 3 years as required by law.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
