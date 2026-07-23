import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionTitle, Chip, Eyebrow } from "@/components/ui-bits";
import { HeartHandshake, Mic, PenLine, Users, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/volunteer")({
  head: () => ({
    meta: [
      { title: "Volunteer with DISHA" },
      { name: "description", content: "Become a peer listener, workshop facilitator, translator, or campus ambassador." },
      { property: "og:title", content: "Volunteer with DISHA" },
      { property: "og:description", content: "Roles for students, counselors and creatives who want to give back." },
    ],
  }),
  component: Volunteer,
});

const U = (id: string, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const roles = [
  { i: Users, t: "Peer Listener", tag: "5 hrs / week", d: "Hold space in anonymous rooms. Full training + a clinician on call." },
  { i: Mic, t: "Workshop Facilitator", tag: "Weekends", d: "Run in-school workshops on stress, friendships, and identity." },
  { i: PenLine, t: "Writer / Translator", tag: "Flexible", d: "Help us write and translate resources into 12 Indian languages." },
  { i: HeartHandshake, t: "Campus Ambassador", tag: "Semester", d: "Bring DISHA to your college and lead a small local chapter." },
];

function Volunteer() {
  return (
    <main>
      <PageHero
        eyebrow="Volunteer"
        title={<>Some of the best listeners <em className="italic">aren't</em> therapists.</>}
        subtitle="If you can hold a difficult sentence without flinching, you can help. Join 2,400 volunteers across India."
        image={U("photo-1529333166437-7750a6dd5a70", 1800)}
      />

      <section className="container-editorial py-14 grid gap-6 md:grid-cols-2">
        {roles.map((r) => (
          <div key={r.t} className="rounded-3xl border border-border bg-card p-8 flex gap-5">
            <div className="grid place-items-center h-12 w-12 rounded-2xl bg-[color:var(--butter)]/60 shrink-0"><r.i className="h-5 w-5" /></div>
            <div className="min-w-0">
              <Chip tone="coral">{r.tag}</Chip>
              <div className="mt-2 font-display text-3xl">{r.t}</div>
              <p className="mt-2 text-muted-foreground">{r.d}</p>
              <button className="mt-4 inline-flex items-center gap-1 text-sm font-semibold">Apply <ArrowUpRight className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </section>

      <section className="container-editorial py-20">
        <SectionTitle eyebrow="How it works" title="Four honest steps." />
        <div className="mt-10 grid gap-8 md:grid-cols-4">
          {[
            ["01", "Apply", "A short form, no CV."],
            ["02", "Interview", "A warm 30-min chat with our team."],
            ["03", "Train", "A paid, 3-week online training."],
            ["04", "Begin", "Start with a mentor beside you."],
          ].map(([n, t, d]) => (
            <div key={n}>
              <div className="font-display text-6xl text-[color:var(--teal)]">{n}</div>
              <div className="mt-3 font-semibold">{t}</div>
              <p className="text-sm text-muted-foreground mt-1">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-editorial pb-20">
        <div className="rounded-[2rem] bg-[color:var(--lavender)]/35 p-10 md:p-14 grid gap-8 md:grid-cols-2 items-center">
          <blockquote>
            <Eyebrow>Volunteer story</Eyebrow>
            <p className="mt-4 font-display text-4xl leading-tight">
              "I thought I was helping other people. I ended up learning how to talk to my own brother."
            </p>
            <div className="mt-6 text-sm text-muted-foreground">Ananya, 21 · Peer Listener since 2024</div>
          </blockquote>
          <img src={U("photo-1544005313-94ddf0286df2", 1200)} alt="" className="rounded-3xl aspect-[4/3] object-cover" />
        </div>
      </section>
    </main>
  );
}
