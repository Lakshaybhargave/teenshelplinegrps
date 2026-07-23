import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionTitle, Chip, Eyebrow } from "@/components/ui-bits";
import { MessageCircle, ShieldCheck, BookOpen, Phone, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/parents")({
  head: () => ({
    meta: [
      { title: "Parents Hub — DISHA" },
      { name: "description", content: "Guides, workshops and 1:1 support to help you show up for your teen without pushing them away." },
      { property: "og:title", content: "Parents Hub — DISHA" },
      { property: "og:description", content: "Support and guidance for Indian parents raising teens today." },
    ],
  }),
  component: Parents,
});

const U = (id: string, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const guides = [
  { t: "How to ask 'are you okay?' — and mean it", tag: "Conversation", img: U("photo-1543269865-cbf427effbad") },
  { t: "When your teen shuts the door on you", tag: "Boundaries", img: U("photo-1516627145497-ae6968895b74") },
  { t: "Exam season: from pressure to partnership", tag: "Academics", img: U("photo-1522202176988-66273c2fd55f") },
  { t: "Social media, sleep and the group chat", tag: "Digital life", img: U("photo-1512428559087-560fa5ceab42") },
  { t: "Talking about mental health across generations", tag: "Family", img: U("photo-1511895426328-dc8714191300") },
  { t: "What a good counselor actually does", tag: "Care", img: U("photo-1573497019940-1c28c88b4f3e") },
];

function Parents() {
  return (
    <main>
      <PageHero
        eyebrow="Parents hub"
        title={<>You don't need the <em className="italic">perfect</em> words. Just the next one.</>}
        subtitle="Warm, practical guidance for Indian parents raising teens today — written with counselors and real families."
        image={U("photo-1511895426328-dc8714191300", 1800)}
      />

      <section className="container-editorial py-16 grid gap-4 md:grid-cols-4">
        {[
          { i: MessageCircle, t: "Talk kits", d: "Scripts for the hard chats" },
          { i: ShieldCheck, t: "Warning signs", d: "What to watch (and not panic about)" },
          { i: BookOpen, t: "Workshops", d: "Live sessions every Saturday" },
          { i: Phone, t: "Parent helpline", d: "Free, confidential, 10am–10pm" },
        ].map((c) => (
          <div key={c.t} className="rounded-3xl border border-border bg-card p-6">
            <div className="grid place-items-center h-11 w-11 rounded-2xl bg-secondary"><c.i className="h-5 w-5" /></div>
            <div className="mt-4 font-display text-2xl">{c.t}</div>
            <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
          </div>
        ))}
      </section>

      <section className="container-editorial py-14">
        <SectionTitle eyebrow="Reading room" title={<>Guides written <em className="italic">with</em> parents.</>} />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <article key={g.t} className="group rounded-3xl overflow-hidden border border-border bg-card">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={g.img} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-6">
                <Chip tone="lavender">{g.tag}</Chip>
                <h3 className="mt-3 font-display text-2xl leading-tight">{g.t}</h3>
                <div className="mt-4 flex items-center gap-1 text-sm font-semibold">Read guide <ArrowUpRight className="h-4 w-4" /></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container-editorial py-20">
        <div className="rounded-[2rem] bg-[color:var(--mint)]/40 p-10 md:p-16 grid gap-10 md:grid-cols-2 items-center">
          <div>
            <Eyebrow>Saturday circle</Eyebrow>
            <h3 className="mt-3 font-display text-5xl leading-[1.02]">A room where parents don't have to pretend.</h3>
            <p className="mt-4 text-lg text-muted-foreground max-w-md">
              A free, moderated weekly circle for parents of teens. 90 minutes. No advice-giving. Just honesty and a therapist in the room.
            </p>
            <Link to="/events" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[color:var(--ink)] text-[color:var(--cream)] px-5 py-3 font-semibold">
              Save my seat <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <img src={U("photo-1529333166437-7750a6dd5a70", 1200)} alt="" className="rounded-3xl aspect-[4/3] object-cover" />
        </div>
      </section>
    </main>
  );
}
