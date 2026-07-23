import { createFileRoute } from "@tanstack/react-router";
import { Chip, Eyebrow, SectionTitle } from "@/components/ui-bits";
import { Heart, MessageCircle, Bookmark, Share2, TrendingUp, Users, Sparkles, ShieldCheck, Hash, Send, Image as ImageIcon, Smile, Trophy, CalendarDays, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community · DISHA" },
      { name: "description", content: "An anonymous, warm and moderated social space for young India. Anonymous posts, verified counselors, real conversations." },
      { property: "og:title", content: "Community · DISHA" },
      { property: "og:description", content: "An anonymous social space for young India." },
    ],
  }),
  component: Community,
});

const U = (id: string, w = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const stories = [
  { name: "Meditate", img: U("photo-1499209974431-9dddcece7f88", 200), tint: "var(--lavender)" },
  { name: "Board tips", img: U("photo-1434030216411-0b793f4b4173", 200), tint: "var(--butter)" },
  { name: "Art hour", img: U("photo-1513364776144-60967b0f800f", 200), tint: "var(--coral)" },
  { name: "Sleep club", img: U("photo-1520206183501-b80df61043c2", 200), tint: "var(--mint)" },
  { name: "Live Q&A", img: U("photo-1573496359142-b8d87734a5a2", 200), tint: "var(--teal)" },
  { name: "Grade 12", img: U("photo-1522202176988-66273c2fd55f", 200), tint: "var(--lavender)" },
  { name: "Parents", img: U("photo-1511895426328-dc8714191300", 200), tint: "var(--butter)" },
];

const feed = [
  {
    author: "Anonymous · Class 11",
    verified: false, anon: true, when: "12m",
    room: "#exam-stress",
    text: "Two months to boards. I'm sleeping 4 hours and my parents think I'm slacking because I 'only' study 9 hours. How do I explain that my brain isn't a machine?",
    img: null,
    stats: { likes: 428, comments: 96, saves: 41 },
    top: "Trending in your school",
  },
  {
    author: "Farah Qureshi",
    verified: true, anon: false, when: "1h",
    role: "Counselor · Delhi",
    img: U("photo-1580489944761-15a19d654956", 200),
    room: "#anxiety",
    text: "Tiny thing that helped a client this week: put your feet flat on the floor and name 3 sounds. Do it when the spiral starts, not after. Not magic — just enough space to choose again.",
    stats: { likes: 1284, comments: 212, saves: 508 },
    top: null,
  },
  {
    author: "arjun.k",
    verified: false, anon: false, when: "3h",
    img: U("photo-1522075469751-3a6694fb2f61", 200),
    room: "#friendships",
    text: "Made up with my best friend after a year of silence. Turns out we were both scared to text first. That's it. That's the post.",
    poll: null,
    image: U("photo-1529333166437-7750a6dd5a70", 1400),
    stats: { likes: 3120, comments: 402, saves: 220 },
    top: "Community favorite",
  },
];

const groups = [
  { n: "Grade 11 study cave", m: "1,240", tint: "var(--butter)" },
  { n: "Queer & questioning", m: "3,412", tint: "var(--lavender)" },
  { n: "Parents of teens", m: "890", tint: "var(--mint)" },
  { n: "Art therapy club", m: "512", tint: "var(--coral)" },
];

const events = [
  { d: "Thu", n: "Meditation with Farah", t: "7:00 pm" },
  { d: "Sat", n: "Open mic: hard weeks", t: "5:30 pm" },
  { d: "Mon", n: "Parents Q&A: teens & phones", t: "8:00 pm" },
];

function Community() {
  return (
    <main className="container-editorial py-10 md:py-14">
      {/* header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <Eyebrow>Community</Eyebrow>
          <h1 className="mt-3 font-display text-5xl md:text-7xl leading-[0.95] tracking-tight">
            The room that <em className="italic">finally</em> gets it.
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold">New post</button>
          <button className="rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold">Post anonymously</button>
        </div>
      </div>

      {/* stories */}
      <div className="flex gap-3 overflow-x-auto pb-3 -mx-5 px-5 md:mx-0 md:px-0">
        {stories.map((s) => (
          <div key={s.name} className="shrink-0 w-24 text-center">
            <div className="relative h-24 w-24 rounded-full p-[3px]" style={{ background: s.tint }}>
              <img src={s.img} className="h-full w-full rounded-full object-cover border-2 border-background" alt=""/>
            </div>
            <div className="mt-2 text-xs">{s.name}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* LEFT sidebar */}
        <aside className="lg:col-span-3 space-y-6 order-2 lg:order-1">
          <div className="rounded-3xl border border-border bg-card p-6">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Your rooms</div>
            <ul className="mt-3 space-y-1">
              {["exam-stress", "anxiety", "friendships", "family", "art-therapy", "sleep-club", "queer-and-questioning"].map((r) => (
                <li key={r}>
                  <a className="flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-secondary text-sm">
                    <Hash className="h-3.5 w-3.5 text-muted-foreground"/>{r}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[color:var(--teal)]"/>
              <div className="text-sm font-semibold">Community guidelines</div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Be gentle. No advice unless asked. No diagnosis. Report harm — a real human replies within 8 minutes.</p>
          </div>
        </aside>

        {/* FEED */}
        <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
          {/* composer */}
          <div className="rounded-3xl border border-border bg-card p-5">
            <div className="flex gap-3">
              <div className="h-10 w-10 rounded-full bg-[color:var(--lavender)] grid place-items-center font-semibold text-sm">D</div>
              <input placeholder="What's on your mind, D?" className="flex-1 bg-secondary/60 rounded-full px-5 py-3 text-sm focus:outline-none"/>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex gap-1">
                <button className="grid place-items-center h-9 w-9 rounded-full hover:bg-secondary"><ImageIcon className="h-4 w-4"/></button>
                <button className="grid place-items-center h-9 w-9 rounded-full hover:bg-secondary"><Smile className="h-4 w-4"/></button>
                <button className="text-xs font-semibold rounded-full bg-secondary px-3 py-2">Poll</button>
                <button className="text-xs font-semibold rounded-full bg-secondary px-3 py-2">Anonymous</button>
              </div>
              <button className="rounded-full bg-primary text-primary-foreground text-xs font-semibold px-4 py-2 inline-flex items-center gap-1.5">Post <Send className="h-3 w-3"/></button>
            </div>
          </div>

          {feed.map((p, i) => (
            <article key={i} className="rounded-3xl border border-border bg-card p-6">
              {p.top && (
                <div className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[color:var(--coral)]">
                  <TrendingUp className="h-3.5 w-3.5"/>{p.top}
                </div>
              )}
              <header className="flex items-center gap-3">
                <div className={`h-10 w-10 rounded-full grid place-items-center font-semibold ${p.anon ? "bg-secondary text-muted-foreground" : ""}`}>
                  {p.anon || !p.img ? "?" : <img src={p.img} alt="" className="h-10 w-10 rounded-full object-cover"/>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-sm">
                    <span className="font-semibold truncate">{p.author}</span>
                    {p.verified && <CheckCircle2 className="h-4 w-4 text-[color:var(--teal)] fill-current"/>}
                    <span className="text-muted-foreground">· {p.when} · in <span className="text-foreground">{p.room}</span></span>
                  </div>
                  {"role" in p && p.role && <div className="text-xs text-muted-foreground">{p.role}</div>}
                </div>
              </header>
              <p className="mt-4 text-[15px] leading-relaxed">{p.text}</p>
              {"image" in p && p.image && (
                <img src={p.image} alt="" className="mt-4 rounded-2xl w-full max-h-[520px] object-cover"/>
              )}
              <div className="mt-5 flex items-center gap-1 text-sm text-muted-foreground">
                <button className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-secondary"><Heart className="h-4 w-4"/>{p.stats.likes}</button>
                <button className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-secondary"><MessageCircle className="h-4 w-4"/>{p.stats.comments}</button>
                <button className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-secondary"><Bookmark className="h-4 w-4"/>{p.stats.saves}</button>
                <button className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-secondary ml-auto"><Share2 className="h-4 w-4"/></button>
              </div>
            </article>
          ))}
        </div>

        {/* RIGHT */}
        <aside className="lg:col-span-3 space-y-6 order-3">
          <div className="rounded-3xl border border-border bg-card p-6">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Groups</div>
            <ul className="mt-3 space-y-3">
              {groups.map((g) => (
                <li key={g.n} className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-2xl" style={{ background: g.tint }} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate">{g.n}</div>
                    <div className="text-xs text-muted-foreground">{g.m} members</div>
                  </div>
                  <button className="text-xs font-semibold rounded-full bg-secondary px-3 py-1.5">Join</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
              <CalendarDays className="h-3.5 w-3.5"/>This week
            </div>
            <ul className="mt-4 space-y-4">
              {events.map((e) => (
                <li key={e.n} className="flex items-start gap-3">
                  <div className="h-11 w-11 rounded-2xl bg-[color:var(--butter)] grid place-items-center font-display text-lg">{e.d}</div>
                  <div>
                    <div className="text-sm font-semibold">{e.n}</div>
                    <div className="text-xs text-muted-foreground">{e.t}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-[color:var(--mint)]/30 p-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest">
              <Trophy className="h-3.5 w-3.5"/>Weekly challenge
            </div>
            <div className="mt-3 font-display text-2xl leading-tight">Send one honest message to someone you miss.</div>
            <div className="mt-4 text-xs text-muted-foreground">2,104 doing it with you</div>
          </div>
        </aside>
      </div>
    </main>
  );
}
