import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Chip, Eyebrow } from "@/components/ui-bits";
import { Calendar, Clock, MapPin, Users, Video, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events · DISHA" },
      { name: "description", content: "Meditations, meetups, school programs, and volunteer nights. All free, all thoughtful." },
      { property: "og:title", content: "Events · DISHA" },
      { property: "og:description", content: "Meditations, meetups, school programs, and volunteer nights." },
    ],
  }),
  component: Events,
});

const U = (id: string, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const featured = {
  t: "Open mic: hard weeks, honest words",
  date: "Sat, 12 Sep · 5:30 pm IST",
  where: "Online · Zoom link on RSVP",
  img: U("photo-1511671782779-c97d3d27a1d4", 1600),
  seats: "412 going · 88 seats left",
  by: "Hosted by Farah Qureshi",
};

const events = [
  { d: "12", m: "Sep", t: "Meditation for exam week", w: "Online", s: "7:00 pm", cat: "Meditation", img: U("photo-1499209974431-9dddcece7f88", 900) },
  { d: "14", m: "Sep", t: "Parents Q&A: teens & phones", w: "Online", s: "8:00 pm", cat: "Parents", img: U("photo-1511895426328-dc8714191300", 900) },
  { d: "17", m: "Sep", t: "School program: Sardar Patel Vidyalaya", w: "New Delhi", s: "10:00 am", cat: "Schools", img: U("photo-1523240795612-9a054b0db644", 900) },
  { d: "21", m: "Sep", t: "Community meetup — Bangalore", w: "Cubbon Park", s: "5:00 pm", cat: "Meetup", img: U("photo-1529333166437-7750a6dd5a70", 900) },
  { d: "24", m: "Sep", t: "Art therapy Saturday", w: "Online", s: "3:00 pm", cat: "Workshop", img: U("photo-1513364776144-60967b0f800f", 900) },
  { d: "28", m: "Sep", t: "Volunteer training cohort", w: "Online", s: "6:30 pm", cat: "Volunteer", img: U("photo-1522202176988-66273c2fd55f", 900) },
];

function Events() {
  return (
    <main>
      <PageHero
        eyebrow="Events"
        title={<>Show up as <em className="italic">much</em> as feels okay.</>}
        subtitle="Small circles. Big feelings. Come alone, come with a friend, come anonymously."
      />

      {/* featured */}
      <section className="container-editorial pb-12">
        <div className="rounded-[2rem] overflow-hidden border border-border bg-card grid lg:grid-cols-2">
          <div className="relative aspect-[16/10] lg:aspect-auto">
            <img src={featured.img} alt="" className="absolute inset-0 h-full w-full object-cover"/>
          </div>
          <div className="p-10 md:p-14 flex flex-col">
            <Chip tone="coral">Featured · this weekend</Chip>
            <h2 className="mt-4 font-display text-5xl md:text-6xl leading-[1] tracking-tight">{featured.t}</h2>
            <div className="mt-6 space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><Calendar className="h-4 w-4"/>{featured.date}</div>
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4"/>{featured.where}</div>
              <div className="flex items-center gap-2"><Users className="h-4 w-4"/>{featured.seats}</div>
            </div>
            <div className="mt-8 flex gap-3">
              <button className="rounded-full bg-primary text-primary-foreground text-sm font-semibold px-6 py-3">RSVP — free</button>
              <button className="rounded-full border border-border text-sm font-semibold px-6 py-3">Add to calendar</button>
            </div>
            <div className="mt-auto pt-8 text-xs text-muted-foreground">{featured.by}</div>
          </div>
        </div>
      </section>

      <section className="container-editorial pb-24">
        <div className="flex items-end justify-between mb-6">
          <Eyebrow>All events</Eyebrow>
          <div className="flex gap-2">
            {["All", "Online", "In-person", "Meditation", "Parents", "Schools"].map((c, i) => (
              <button key={c} className={`text-xs font-semibold rounded-full px-3 py-1.5 ${i === 0 ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>{c}</button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {events.map((e) => (
            <article key={e.t} className="group rounded-3xl border border-border bg-card overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={e.img} alt="" className="h-full w-full object-cover group-hover:scale-105 transition duration-700"/>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <Chip>{e.cat}</Chip>
                    <div className="mt-3 font-display text-2xl leading-tight">{e.t}</div>
                  </div>
                  <div className="text-center shrink-0 ml-3">
                    <div className="font-display text-4xl leading-none">{e.d}</div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{e.m}</div>
                  </div>
                </div>
                <div className="mt-5 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3"/>{e.s}</span>
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3"/>{e.w}</span>
                </div>
                <button className="mt-5 w-full rounded-full bg-secondary text-sm font-semibold py-2.5 inline-flex items-center justify-center gap-1.5">
                  RSVP <ArrowUpRight className="h-3.5 w-3.5"/>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
