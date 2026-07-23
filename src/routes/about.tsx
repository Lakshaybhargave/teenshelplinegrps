import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Chip, Eyebrow, SectionTitle } from "@/components/ui-bits";
import { HeartHandshake, Users, GraduationCap, Building2, Sparkles, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About DISHA — a modern youth mental health platform" },
      { name: "description", content: "Our mission, story and the people behind DISHA — India's warmest space for teen mental wellness." },
      { property: "og:title", content: "About DISHA" },
      { property: "og:description", content: "Our mission, story and the people behind DISHA." },
    ],
  }),
  component: About,
});

const U = (id: string, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

function About() {
  return (
    <main>
      <PageHero
        eyebrow="About DISHA"
        title={<>We're building the <em className="italic">therapist</em> India<br className="hidden md:block"/> never had at 15.</>}
        subtitle="DISHA started as a WhatsApp group between three counselors and eight teenagers. Today it's a national platform — still built with them, not for them."
        image={U("photo-1529333166437-7750a6dd5a70", 1800)}
      />

      {/* Mission / Vision */}
      <section className="container-editorial py-20 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Mission</Eyebrow>
          <h2 className="mt-3 font-display text-5xl md:text-6xl leading-[0.98] tracking-tight">
            Make talking about your mind as normal as talking about a headache.
          </h2>
        </div>
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
          {[
            { t: "Vision", d: "A generation of Indians that grows up with mental literacy — like they grow up with cricket.", tint: "var(--butter)" },
            { t: "Our promise", d: "Anonymous by default. Never advertised to. Built with teens on our team, not focus-grouped past them.", tint: "var(--mint)" },
            { t: "Who we serve", d: "Teens 13–19 first. Then the parents, teachers and counselors who love them.", tint: "var(--lavender)" },
            { t: "Where we work", d: "220+ cities. 240+ schools. 12 languages, growing.", tint: "var(--coral)" },
          ].map((c) => (
            <div key={c.t} className="rounded-3xl p-7" style={{ background: `color-mix(in oklab, ${c.tint} 55%, var(--cream))` }}>
              <div className="text-xs uppercase tracking-widest opacity-70">{c.t}</div>
              <p className="mt-3 font-display text-2xl leading-tight">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story timeline */}
      <section className="container-editorial py-20">
        <SectionTitle eyebrow="Our story" title={<>From a group chat to <em className="italic">240 schools</em>.</>} />
        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {[
            { y: "2021", t: "The group chat", d: "Three counselors and eight teens start meeting on Sunday nights." },
            { y: "2022", t: "First 50 schools", d: "Bangalore public schools invite DISHA to run in-person sessions." },
            { y: "2024", t: "The app", d: "We launch the anonymous community and the mood journal." },
            { y: "2026", t: "National rollout", d: "1M+ young Indians, 12 languages, a growing counselor network." },
          ].map((it) => (
            <div key={it.y}>
              <div className="font-display text-6xl text-[color:var(--coral)]">{it.y}</div>
              <div className="mt-3 font-semibold">{it.t}</div>
              <p className="text-sm text-muted-foreground mt-2">{it.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How we help */}
      <section className="container-editorial py-20">
        <SectionTitle eyebrow="How we help" title="Four doorways. One safe house." />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {[
            { i: HeartHandshake, t: "1-on-1 counselors", d: "Verified therapists trained for adolescents. From ₹0 (school-covered) to ₹1,500." },
            { i: Users, t: "Peer community", d: "Anonymous rooms moderated by trained young adults and clinicians." },
            { i: GraduationCap, t: "School programs", d: "Workshops, teacher training, and always-on student support." },
            { i: Sparkles, t: "Self-care tools", d: "Mood journal, self-assessment quizzes, guided meditations, safety plans." },
          ].map((c) => (
            <div key={c.t} className="rounded-3xl border border-border bg-card p-8 flex gap-5">
              <div className="grid place-items-center h-12 w-12 rounded-2xl bg-secondary shrink-0"><c.i className="h-5 w-5" /></div>
              <div>
                <div className="font-display text-3xl leading-tight">{c.t}</div>
                <p className="mt-2 text-muted-foreground">{c.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Impact */}
      <section className="bg-[color:var(--ink)] text-[color:var(--cream)] py-24 mt-10">
        <div className="container-editorial">
          <div className="eyebrow text-white/60">Impact so far</div>
          <div className="mt-6 grid gap-10 md:grid-cols-4">
            {[
              ["1.2M", "young Indians reached"],
              ["240+", "schools partnered"],
              ["18,400", "counseling sessions"],
              ["96%", "would recommend"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-7xl md:text-8xl leading-none">{n}</div>
                <div className="mt-2 text-sm text-white/70">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="container-editorial py-20">
        <Eyebrow>Partners & friends</Eyebrow>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {["NIMHANS", "iCall", "UNICEF", "CBSE", "TISS", "The Live Love Laugh", "YourDOST", "Snehi", "Vandrevala", "Manas", "Mpower", "AASRA"].map((p) => (
            <div key={p} className="aspect-[3/2] rounded-2xl border border-border bg-card grid place-items-center font-display text-xl md:text-2xl text-muted-foreground">
              {p}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
