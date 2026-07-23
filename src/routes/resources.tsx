import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Chip, Eyebrow } from "@/components/ui-bits";
import { Search, ArrowUpRight, BookOpen, Clock } from "lucide-react";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Mental health resources · DISHA" },
      { name: "description", content: "Beautifully written, teen-first guides on anxiety, exam stress, bullying, sleep, relationships and more." },
      { property: "og:title", content: "Mental health resources · DISHA" },
      { property: "og:description", content: "Teen-first guides on the things that actually weigh on you." },
    ],
  }),
  component: Resources,
});

const U = (id: string, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const topics = [
  { t: "Depression", d: "The heavy days, and how to make them lighter.", img: U("photo-1494369730865-e50a1a1de07f", 900), read: "12 min" },
  { t: "Anxiety", d: "When your brain won't stop rehearsing worst-cases.", img: U("photo-1499209974431-9dddcece7f88", 900), read: "9 min" },
  { t: "Bullying", d: "Naming what happened, and what to do next.", img: U("photo-1520975916090-3105956dac38", 900), read: "10 min" },
  { t: "Exam stress", d: "A study plan that respects your nervous system.", img: U("photo-1434030216411-0b793f4b4173", 900), read: "7 min" },
  { t: "Friendships", d: "Growing apart, drifting close, staying honest.", img: U("photo-1529333166437-7750a6dd5a70", 900), read: "8 min" },
  { t: "Relationships", d: "Crushes, boundaries, and the myth of forever.", img: U("photo-1516589178581-6cd7833ae3b2", 900), read: "11 min" },
  { t: "Career pressure", d: "When 'what will you become' feels like a trap.", img: U("photo-1522202176988-66273c2fd55f", 900), read: "9 min" },
  { t: "Cyberbullying", d: "The internet is real. So is the hurt.", img: U("photo-1512428559087-560fa5ceab42", 900), read: "8 min" },
  { t: "Family issues", d: "Loving people you don't always understand.", img: U("photo-1511895426328-dc8714191300", 900), read: "10 min" },
  { t: "Self esteem", d: "Learning to be your own kind roommate.", img: U("photo-1517486808906-6ca8b3f04846", 900), read: "9 min" },
  { t: "Loneliness", d: "The room can be full and still feel empty.", img: U("photo-1499424157903-a1beba52422f", 900), read: "8 min" },
  { t: "Sleep", d: "Boring answers that actually work.", img: U("photo-1520206183501-b80df61043c2", 900), read: "6 min" },
];

function Resources() {
  return (
    <main>
      <PageHero
        eyebrow="Resources"
        title={<>Words that <em className="italic">don't lecture</em> you.</>}
        subtitle="Real writers. Real counselors. Guides written the way we wish someone had written them for us."
      />

      {/* Search bar */}
      <section className="container-editorial">
        <div className="flex items-center gap-2 rounded-full border border-border bg-card px-5 py-4 max-w-2xl">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input placeholder="Search 400+ articles — try 'panic before presentations'" className="flex-1 bg-transparent focus:outline-none text-sm" />
          <button className="text-xs font-semibold rounded-full bg-primary text-primary-foreground px-3 py-1.5">Go</button>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {["Anxiety", "Sleep", "Exam stress", "Family", "Break-ups", "Body image", "Anger"].map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>
      </section>

      {/* Featured editorial */}
      <section className="container-editorial py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-border bg-card">
            <img src={U("photo-1499209974431-9dddcece7f88", 1600)} className="w-full h-[420px] object-cover" alt=""/>
            <div className="p-8 md:p-12">
              <Chip tone="coral">Editor's pick</Chip>
              <h2 className="mt-4 font-display text-4xl md:text-6xl leading-[1] tracking-tight">
                The quiet epidemic of "I'm fine, actually."
              </h2>
              <p className="mt-5 text-muted-foreground text-lg max-w-2xl">
                A long read on the shape anxiety takes in Indian classrooms — and the small, unshowy things that helped nine teens turn a corner.
              </p>
              <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
                <img src={U("photo-1573496359142-b8d87734a5a2", 80)} className="h-8 w-8 rounded-full object-cover" alt=""/>
                Dr. Ananya Rao · <Clock className="h-3 w-3" /> 14 min
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 grid gap-4">
            {topics.slice(0, 3).map((t) => (
              <Link key={t.t} to="/resources" className="group rounded-3xl border border-border bg-card p-5 flex gap-4 items-center">
                <img src={t.img} className="h-24 w-24 rounded-2xl object-cover shrink-0" alt=""/>
                <div className="min-w-0">
                  <Chip>{t.read}</Chip>
                  <div className="mt-2 font-display text-2xl leading-tight">{t.t}</div>
                  <div className="text-sm text-muted-foreground truncate">{t.d}</div>
                </div>
                <ArrowUpRight className="h-4 w-4 opacity-40 group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* All topics */}
      <section className="container-editorial pb-24">
        <div className="flex items-end justify-between">
          <Eyebrow>Explore by topic</Eyebrow>
          <div className="text-sm text-muted-foreground">{topics.length} topics · 400+ articles</div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((t) => (
            <Link key={t.t} to="/resources" className="group rounded-3xl overflow-hidden border border-border bg-card">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={t.img} alt="" className="h-full w-full object-cover group-hover:scale-105 transition duration-700"/>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="font-display text-3xl leading-tight">{t.t}</div>
                  <ArrowUpRight className="h-5 w-5 opacity-40 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition"/>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{t.d}</p>
                <div className="mt-4 text-xs text-muted-foreground flex items-center gap-1.5"><BookOpen className="h-3 w-3"/>{t.read}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
