import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionTitle, Eyebrow, Chip } from "@/components/ui-bits";
import { CheckCircle2, ArrowUpRight, School as SchoolIcon } from "lucide-react";

export const Route = createFileRoute("/schools")({
  head: () => ({
    meta: [
      { title: "For Schools — DISHA" },
      { name: "description", content: "Bring DISHA to your school: workshops, teacher training, and always-on student support." },
      { property: "og:title", content: "DISHA for Schools" },
      { property: "og:description", content: "Whole-school wellbeing programs for grades 6–12." },
    ],
  }),
  component: Schools,
});

const U = (id: string, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

function Schools() {
  return (
    <main>
      <PageHero
        eyebrow="For schools"
        title={<>Wellbeing that lives in the <em className="italic">timetable</em>, not the noticeboard.</>}
        subtitle="A three-year whole-school program for grades 6–12 — student workshops, teacher training, parent circles, and always-on counseling."
        image={U("photo-1523240795612-9a054b0db644", 1800)}
      />

      <section className="container-editorial py-16 grid gap-8 md:grid-cols-3">
        {[
          { n: "240+", l: "partner schools across India" },
          { n: "1,800", l: "teachers trained in first-aid mental health" },
          { n: "94%", l: "students report DISHA feels safe" },
        ].map(([]) => null) as any}
        {[
          ["240+", "partner schools across India"],
          ["1,800", "teachers trained in first-aid mental health"],
          ["94%", "students report DISHA feels safe"],
        ].map(([n, l]) => (
          <div key={l} className="rounded-3xl bg-[color:var(--butter)]/50 p-8">
            <div className="font-display text-6xl">{n}</div>
            <div className="mt-2 text-sm text-muted-foreground">{l}</div>
          </div>
        ))}
      </section>

      <section className="container-editorial py-14">
        <SectionTitle eyebrow="The program" title="Three pillars, one calendar year." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { t: "Students", tag: "Weekly", d: "Age-appropriate workshops on stress, friendships, identity, and asking for help.", img: U("photo-1509062522246-3755977927d7") },
            { t: "Teachers", tag: "Monthly", d: "Certified training in noticing, listening, and safe referrals — CBSE aligned.", img: U("photo-1580582932707-520aed937b7b") },
            { t: "Parents", tag: "Termly", d: "Circles and talks that turn the PTA into a real support system.", img: U("photo-1511895426328-dc8714191300") },
          ].map((p) => (
            <div key={p.t} className="rounded-3xl overflow-hidden border border-border bg-card">
              <img src={p.img} alt="" className="w-full aspect-[4/3] object-cover" />
              <div className="p-6">
                <Chip tone="teal">{p.tag}</Chip>
                <div className="mt-3 font-display text-3xl">{p.t}</div>
                <p className="mt-2 text-muted-foreground">{p.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-editorial py-20 grid gap-10 lg:grid-cols-2">
        <div>
          <Eyebrow>What's included</Eyebrow>
          <h3 className="mt-3 font-display text-5xl leading-[1.02]">A partner, not a vendor.</h3>
          <ul className="mt-8 space-y-4">
            {[
              "Weekly on-site or hybrid student sessions",
              "24/7 anonymous counselor chat for every student",
              "CBSE / IB / ICSE aligned curriculum modules",
              "Termly parent circles and quarterly reports",
              "Crisis protocol and school leadership hotline",
              "Impact dashboard for school administrators",
            ].map((x) => (
              <li key={x} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 mt-0.5 text-[color:var(--teal)] shrink-0" />
                <span className="text-lg">{x}</span>
              </li>
            ))}
          </ul>
        </div>
        <form className="rounded-[2rem] bg-card border border-border p-8 md:p-10">
          <div className="flex items-center gap-2">
            <div className="grid place-items-center h-10 w-10 rounded-2xl bg-[color:var(--mint)]/50"><SchoolIcon className="h-5 w-5" /></div>
            <div className="font-display text-2xl">Request a school visit</div>
          </div>
          <div className="mt-6 grid gap-4">
            {[
              ["School name", "Delhi Public School, R.K. Puram"],
              ["Your name", "Priya Menon"],
              ["Role", "Principal, Counselor, PTA lead…"],
              ["Email", "you@school.edu"],
              ["City", "Bengaluru"],
            ].map(([l, p]) => (
              <label key={l} className="grid gap-1.5">
                <span className="text-xs uppercase tracking-widest text-muted-foreground">{l}</span>
                <input placeholder={p} className="rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </label>
            ))}
            <label className="grid gap-1.5">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Tell us about your school</span>
              <textarea rows={4} placeholder="Grades, size, what you're hoping for…" className="rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </label>
            <button type="button" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground py-3 font-semibold">
              Send request <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
