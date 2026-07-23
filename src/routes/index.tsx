import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  MessageCircleHeart,
  Users,
  BookOpen,
  Headphones,
  Star,
  Play,
  Phone,
  Compass,
  HeartHandshake,
  Leaf,
  Moon,
  Sun,
  Sunrise,
} from "lucide-react";
import { Chip, Eyebrow, SectionTitle } from "@/components/ui-bits";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DISHA — a safe space for young minds" },
      { name: "description", content: "A modern, warm and premium mental wellness platform for teens, parents, educators and counselors across India." },
      { property: "og:title", content: "DISHA — a safe space for young minds" },
      { property: "og:description", content: "A modern, warm and premium mental wellness platform for teens, parents, educators and counselors across India." },
    ],
  }),
  component: Home,
});

const U = (id: string, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const topics = [
  { title: "Exam stress", tint: "var(--butter)", img: U("photo-1522202176988-66273c2fd55f", 900), tag: "Most read" },
  { title: "Anxiety", tint: "var(--lavender)", img: U("photo-1499209974431-9dddcece7f88", 900) },
  { title: "Friendships", tint: "var(--mint)", img: U("photo-1529333166437-7750a6dd5a70", 900) },
  { title: "Family", tint: "var(--butter)", img: U("photo-1511895426328-dc8714191300", 900) },
  { title: "Self esteem", tint: "var(--lavender)", img: U("photo-1517486808906-6ca8b3f04846", 900) },
  { title: "Sleep", tint: "var(--mint)", img: U("photo-1520206183501-b80df61043c2", 900) },
  { title: "Bullying", tint: "var(--butter)", img: U("photo-1520975916090-3105956dac38", 900) },
  { title: "Loneliness", tint: "var(--lavender)", img: U("photo-1499424157903-a1beba52422f", 900) },
];

const counselors = [
  { name: "Dr. Ananya Rao", city: "Bangalore", speciality: "Adolescent CBT", years: 12, img: U("photo-1573496359142-b8d87734a5a2", 500), rate: "₹1,200/session" },
  { name: "Mihir Sen", city: "Kolkata", speciality: "Academic pressure", years: 8, img: U("photo-1544005313-94ddf0286df2", 500), rate: "₹900/session" },
  { name: "Farah Qureshi", city: "Delhi", speciality: "Anxiety & sleep", years: 10, img: U("photo-1580489944761-15a19d654956", 500), rate: "₹1,100/session" },
  { name: "Rohan Iyer", city: "Chennai", speciality: "LGBTQ+ youth", years: 6, img: U("photo-1607746882042-944635dfe10e", 500), rate: "₹850/session" },
];

const articles = [
  { cat: "Guide", title: "How to talk to your parents about therapy", read: "6 min read", img: U("photo-1511895426328-dc8714191300", 900), author: "Kavya M." },
  { cat: "Reflection", title: "The quiet cost of always being 'the strong one'", read: "8 min read", img: U("photo-1499209974431-9dddcece7f88", 900), author: "Dr. Rao" },
  { cat: "Playbook", title: "A 15-minute wind-down before board exams", read: "4 min read", img: U("photo-1434030216411-0b793f4b4173", 900), author: "Riya P." },
];

const stories = [
  { name: "Advait, 17", quote: "For the first time, someone listened without trying to fix me.", img: U("photo-1531123897727-8f129e1688ce", 500) },
  { name: "Simran, 15", quote: "The counselor felt like an older sister who actually got it.", img: U("photo-1543269865-cbf427effbad", 500) },
  { name: "Rahul, 16", quote: "I stopped feeling like the only one carrying this weight.", img: U("photo-1522075469751-3a6694fb2f61", 500) },
];

export default function Home() {}
function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="container-editorial pt-8 md:pt-14 pb-16 md:pb-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--coral)] animate-pulse" />
                Trusted by 240+ schools across India
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.05 }}
                className="mt-6 font-display text-[3.5rem] sm:text-7xl lg:text-[7.5rem] leading-[0.92] tracking-tight"
              >
                A soft place
                <br />
                for <em className="italic text-[color:var(--coral)]">loud</em> feelings.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="mt-7 max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed"
              >
                DISHA is a modern mental wellness space for young India — where
                teens, parents, teachers and counselors meet to talk, learn and
                heal, without stigma.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-9 flex flex-wrap items-center gap-3"
              >
                <Link
                  to="/community"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3.5 text-sm font-semibold hover:bg-primary/90 transition"
                >
                  Join the community
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  to="/counselors"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-semibold hover:bg-secondary transition"
                >
                  <Play className="h-4 w-4" />
                  Talk to a counselor
                </Link>
              </motion.div>

              <div className="mt-10 flex items-center gap-4">
                <div className="flex -space-x-2.5">
                  {[
                    "photo-1494790108377-be9c29b29330",
                    "photo-1531123897727-8f129e1688ce",
                    "photo-1544005313-94ddf0286df2",
                    "photo-1517841905240-472988babdf9",
                  ].map((id) => (
                    <img
                      key={id}
                      src={U(id, 120)}
                      alt=""
                      className="h-9 w-9 rounded-full object-cover ring-2 ring-background"
                    />
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current text-[color:var(--coral)]" />
                    ))}
                    <span className="ml-1 font-semibold">4.9</span>
                  </div>
                  <div className="text-muted-foreground">from 12,400 young Indians</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.1 }}
                className="relative aspect-[4/5] rounded-[2rem] overflow-hidden"
              >
                <img
                  src={U("photo-1531123897727-8f129e1688ce", 1200)}
                  alt="A young person journaling"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div className="text-white">
                    <div className="text-xs uppercase tracking-widest opacity-80">Story</div>
                    <div className="font-display text-2xl leading-tight">Meera found her voice.</div>
                  </div>
                  <button className="grid place-items-center h-11 w-11 rounded-full bg-white/95 text-[color:var(--ink)]">
                    <Play className="h-4 w-4 fill-current" />
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="hidden md:flex absolute -left-8 bottom-10 w-[260px] rounded-2xl bg-card border border-border shadow-lg p-4 items-start gap-3 animate-float"
              >
                <div className="grid place-items-center h-10 w-10 rounded-xl bg-[color:var(--mint)] text-[color:var(--ink)]">
                  <MessageCircleHeart className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold">Anonymous · 2m</div>
                  <p className="text-sm text-muted-foreground mt-1">
                    "First time I said it out loud. Thank you for holding space."
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.55 }}
                className="hidden md:flex absolute -right-6 top-14 rounded-2xl bg-[color:var(--ink)] text-[color:var(--cream)] p-4 flex-col gap-1 w-[220px]"
              >
                <div className="flex items-center gap-2 text-xs opacity-70">
                  <ShieldCheck className="h-3.5 w-3.5" /> End-to-end private
                </div>
                <div className="font-display text-2xl mt-1">100% anonymous mode</div>
              </motion.div>
            </div>
          </div>

          {/* trust bar */}
          <div className="mt-16 md:mt-24 hairline pt-8 flex flex-wrap items-center gap-x-10 gap-y-4">
            <div className="eyebrow">Recognized by</div>
            {["NIMHANS", "iCall", "YourDOST", "CBSE", "The Live Love Laugh", "UNICEF India"].map((n) => (
              <div key={n} className="font-display text-2xl opacity-70">{n}</div>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK HELP */}
      <section className="container-editorial py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionTitle
              eyebrow="Right now"
              title={<>What do you need <em className="italic">today</em>?</>}
              subtitle="Choose a doorway. There's no wrong one — and no one is watching."
            />
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
            {[
              { icon: MessageCircleHeart, title: "Just talk", copy: "Open an anonymous chat with a peer.", to: "/community", tint: "var(--mint)" },
              { icon: HeartHandshake, title: "Book a counselor", copy: "Verified therapists, from ₹0 to ₹1500.", to: "/counselors", tint: "var(--butter)" },
              { icon: Compass, title: "Self-check-in", copy: "A 3-minute quiz to name how you feel.", to: "/assessment", tint: "var(--lavender)" },
              { icon: Phone, title: "I need help now", copy: "Crisis lines, safety plan, quick exit.", to: "/crisis", tint: "var(--coral)" },
            ].map((c) => (
              <Link
                key={c.title}
                to={c.to}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 hover:-translate-y-1 transition"
              >
                <div
                  className="grid place-items-center h-11 w-11 rounded-2xl text-[color:var(--ink)]"
                  style={{ background: c.tint }}
                >
                  <c.icon className="h-5 w-5" />
                </div>
                <div className="mt-8 font-display text-3xl leading-tight">{c.title}</div>
                <p className="mt-2 text-sm text-muted-foreground">{c.copy}</p>
                <ArrowUpRight className="absolute top-6 right-6 h-5 w-5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY HIGHLIGHT */}
      <section className="container-editorial py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle
            eyebrow="Community"
            title={<>A quieter kind of <em className="italic">social</em>.</>}
            subtitle="Anonymous by default, verified counselors on tap, no follower counts. Just a room that finally makes sense."
          />
          <Link to="/community" className="inline-flex items-center gap-1.5 font-semibold text-sm">
            Enter the room <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-8 rounded-3xl border border-border overflow-hidden bg-card">
            <img src={U("photo-1529333166437-7750a6dd5a70", 1600)} alt="" className="h-64 md:h-80 w-full object-cover" />
            <div className="p-6 md:p-8">
              <Chip tone="coral">Trending</Chip>
              <div className="mt-3 font-display text-3xl md:text-5xl leading-tight">
                "Board exams broke me open. Here's what put me back together."
              </div>
              <div className="mt-4 flex items-center gap-3 text-sm text-muted-foreground">
                <img src={U("photo-1494790108377-be9c29b29330", 80)} className="h-7 w-7 rounded-full object-cover" alt="" />
                Anonymous · in <span className="text-foreground">#exam-stress</span> · 12h · 428 replies
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 grid gap-4">
            {[
              { cat: "Groups", title: "Grade 11 study cave", meta: "1,240 members · very active" },
              { cat: "Live", title: "Meditation with Farah", meta: "Tomorrow · 7:00 pm IST" },
              { cat: "Poll", title: "How's your week been?", meta: "3,208 votes · closes Sunday" },
            ].map((it) => (
              <div key={it.title} className="rounded-3xl border border-border bg-card p-6 flex flex-col justify-between min-h-[9rem]">
                <Chip>{it.cat}</Chip>
                <div>
                  <div className="font-display text-2xl leading-tight">{it.title}</div>
                  <div className="text-sm text-muted-foreground mt-1">{it.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOPICS BENTO */}
      <section className="container-editorial py-16 md:py-24">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <SectionTitle
            eyebrow="What weighs on you"
            title={<>Name it. It gets <em className="italic">lighter</em>.</>}
          />
          <Link to="/resources" className="text-sm font-semibold inline-flex items-center gap-1.5">
            All 40+ topics <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {topics.map((t, i) => (
            <Link
              key={t.title}
              to="/resources"
              className={`group relative overflow-hidden rounded-3xl border border-border ${i === 0 ? "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto" : "aspect-[4/5]"}`}
              style={{ background: t.tint }}
            >
              <img src={t.img} alt="" className="absolute inset-0 h-full w-full object-cover mix-blend-multiply opacity-90 group-hover:scale-105 transition duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                <div>
                  {t.tag && <div className="text-[10px] uppercase tracking-widest opacity-90 mb-1">{t.tag}</div>}
                  <div className={`font-display ${i === 0 ? "text-5xl md:text-7xl" : "text-2xl md:text-3xl"} leading-none`}>
                    {t.title}
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 opacity-80 group-hover:opacity-100" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* COUNSELORS */}
      <section className="container-editorial py-16 md:py-24">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <SectionTitle
            eyebrow="Counselors"
            title={<>Grown-ups who actually <em className="italic">get it</em>.</>}
            subtitle="Every counselor on DISHA is verified, trained in adolescent care, and rated by real students."
          />
          <Link to="/counselors" className="text-sm font-semibold inline-flex items-center gap-1.5">
            Browse all <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {counselors.map((c) => (
            <div key={c.name} className="group rounded-3xl border border-border bg-card overflow-hidden">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={c.img} alt={c.name} className="h-full w-full object-cover group-hover:scale-105 transition duration-700" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <div className="font-semibold">{c.name}</div>
                  <div className="text-xs text-muted-foreground">{c.city}</div>
                </div>
                <div className="text-sm text-muted-foreground mt-1">{c.speciality}</div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-xs">{c.years} yrs · <span className="text-[color:var(--coral)]">★ 4.9</span></div>
                  <div className="text-xs font-semibold">{c.rate}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDITORIAL / ARTICLES */}
      <section className="bg-[color:var(--ink)] text-[color:var(--cream)] py-20 md:py-28 mt-12">
        <div className="container-editorial">
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div className="max-w-2xl">
              <div className="eyebrow text-white/60">Read</div>
              <h2 className="mt-3 font-display text-5xl md:text-7xl leading-[1] tracking-tight">
                Words that <em className="italic text-[color:var(--butter)]">feel like</em> a friend.
              </h2>
            </div>
            <Link to="/resources" className="text-sm font-semibold inline-flex items-center gap-1.5 text-white">
              Journal home <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {articles.map((a, i) => (
              <article key={a.title} className={`${i === 0 ? "md:col-span-2 md:row-span-1" : ""} group`}>
                <div className={`overflow-hidden rounded-3xl ${i === 0 ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
                  <img src={a.img} alt="" className="h-full w-full object-cover group-hover:scale-105 transition duration-700" />
                </div>
                <div className="mt-5 flex items-center gap-3 text-xs uppercase tracking-widest text-white/60">
                  <span>{a.cat}</span><span>·</span><span>{a.read}</span>
                </div>
                <h3 className={`mt-3 font-display ${i === 0 ? "text-4xl md:text-5xl" : "text-2xl md:text-3xl"} leading-tight`}>
                  {a.title}
                </h3>
                <div className="mt-3 text-sm text-white/60">by {a.author}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STORIES */}
      <section className="container-editorial py-20 md:py-28">
        <SectionTitle
          eyebrow="Success stories"
          title={<>Real teens. Real <em className="italic">turnarounds</em>.</>}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {stories.map((s) => (
            <figure key={s.name} className="rounded-3xl bg-card border border-border p-8">
              <blockquote className="font-display text-3xl md:text-4xl leading-[1.1]">
                "{s.quote}"
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <img src={s.img} alt="" className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <div className="font-semibold text-sm">{s.name}</div>
                  <div className="text-xs text-muted-foreground">DISHA member</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* MOODS STRIP */}
      <section className="container-editorial pb-20">
        <div className="rounded-[2rem] bg-[color:var(--butter)] p-10 md:p-16 overflow-hidden relative">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <Eyebrow>Mood journal</Eyebrow>
              <h3 className="mt-3 font-display text-5xl md:text-6xl leading-[1] tracking-tight">
                A gentler way to<br />track your <em className="italic">weather inside</em>.
              </h3>
              <p className="mt-5 text-lg text-[color:var(--ink)]/70 max-w-md">
                Two taps a day. See patterns emerge. Share nothing you don't want to.
              </p>
              <Link to="/journal" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[color:var(--ink)] text-[color:var(--cream)] px-5 py-3 text-sm font-semibold">
                Start today <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: 35 }).map((_, i) => {
                const colors = ["var(--mint)", "var(--coral)", "var(--lavender)", "var(--butter)", "var(--teal)"];
                const c = colors[(i * 7) % colors.length];
                const size = 0.4 + ((i % 5) * 0.15);
                return (
                  <div key={i} className="aspect-square rounded-xl bg-[color:var(--ink)]/5 relative">
                    <div className="absolute inset-1 rounded-lg" style={{ background: c, opacity: size }} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS marquee */}
      <section className="py-6 overflow-hidden">
        <div className="flex gap-6 animate-marquee w-max">
          {[...testimonials, ...testimonials].map((t, i) => (
            <div key={i} className="w-[420px] shrink-0 rounded-2xl border border-border bg-card p-6">
              <div className="text-sm">"{t.q}"</div>
              <div className="mt-4 text-xs text-muted-foreground">{t.n} · {t.r}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container-editorial py-20 md:py-28">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <SectionTitle
              eyebrow="Questions"
              title={<>Yes, you can <em className="italic">ask</em> that.</>}
              subtitle="No such thing as a silly one. We keep answers short and human."
            />
          </div>
          <div className="lg:col-span-7 divide-y divide-border rounded-3xl border border-border bg-card">
            {faqs.map((f, i) => (
              <details key={i} className="group p-6 md:p-8">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="font-display text-2xl md:text-3xl leading-tight pr-6">{f.q}</span>
                  <span className="grid place-items-center h-9 w-9 rounded-full border border-border shrink-0 group-open:rotate-45 transition-transform">
                    <span className="text-lg leading-none">+</span>
                  </span>
                </summary>
                <p className="mt-4 text-muted-foreground max-w-2xl">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="container-editorial pb-24">
        <div className="rounded-[2rem] bg-[color:var(--lavender)]/40 p-10 md:p-16 grid lg:grid-cols-2 gap-8 items-center border border-border">
          <div>
            <Eyebrow>The DISHA letter</Eyebrow>
            <h3 className="mt-3 font-display text-5xl md:text-6xl leading-[1] tracking-tight">
              One gentle email.<br />Every <em className="italic">Sunday</em>.
            </h3>
            <p className="mt-5 text-lg text-muted-foreground max-w-md">
              Stories, small tools and one prompt to try. Never sold, never noisy.
            </p>
          </div>
          <form className="flex flex-col sm:flex-row gap-3">
            <input
              placeholder="your@email.com"
              className="flex-1 rounded-full bg-card border border-border px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button className="rounded-full bg-primary text-primary-foreground px-6 py-4 text-sm font-semibold whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

const testimonials = [
  { q: "It doesn't feel like therapy. It feels like a friend who knows a lot.", n: "Kabir, 16", r: "Mumbai" },
  { q: "As a mother I finally have language for what my daughter is going through.", n: "Priya", r: "Parent" },
  { q: "We rolled DISHA out to 400 students. Counselor bookings tripled.", n: "Ms. Nair", r: "Principal, Kochi" },
  { q: "The anonymous room saved me on a really dark night.", n: "Anonymous", r: "Class 12" },
  { q: "Beautifully made. And it doesn't talk down to us.", n: "Ayesha, 15", r: "Hyderabad" },
];

const faqs = [
  { q: "Is DISHA really free for students?", a: "Yes. All community features, articles, self-assessments and mood tools are free forever. Counselor sessions are subsidized by our school partners and range from free to ₹1,500." },
  { q: "Will my parents see what I write?", a: "No. Everything is anonymous by default. You control what you share and with whom. Our privacy model was built with teen advisors." },
  { q: "Are the counselors qualified?", a: "Every counselor is licensed, background-checked and trained specifically in adolescent care by NIMHANS-affiliated clinicians." },
  { q: "Can my school join DISHA?", a: "Yes. We run programs with 240+ schools. Head to the About page and reach out — we'll set your school up in under a week." },
  { q: "What if I'm in crisis?", a: "Tap 'Need help now' at the top of any page. You'll get instant access to crisis lines, chat support and a safety plan." },
];
