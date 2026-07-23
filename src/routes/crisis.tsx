import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle, Phone, MessageSquare, ArrowRight, ShieldCheck, MapPin, LogOut, Heart } from "lucide-react";

export const Route = createFileRoute("/crisis")({
  head: () => ({
    meta: [
      { title: "Crisis support · DISHA" },
      { name: "description", content: "If you or someone you love needs help right now — call these numbers, chat with a counselor, or use quick exit." },
      { property: "og:title", content: "Crisis support · DISHA" },
      { property: "og:description", content: "If you or someone you love needs help right now." },
    ],
  }),
  component: Crisis,
});

const lines = [
  { n: "iCall (TISS)", num: "9152987821", when: "Mon–Sat · 8 am – 10 pm", lang: "English, Hindi, Marathi" },
  { n: "Vandrevala Foundation", num: "1860 2662 345", when: "24 / 7", lang: "Multiple Indian languages" },
  { n: "AASRA", num: "9820466726", when: "24 / 7", lang: "English, Hindi" },
  { n: "Snehi", num: "9582208181", when: "24 / 7", lang: "English, Hindi" },
];

function Crisis() {
  return (
    <div className="min-h-screen bg-[color:var(--ink)] text-[color:var(--cream)]">
      {/* minimal top bar */}
      <header className="sticky top-0 z-40 bg-[color:var(--ink)]/85 backdrop-blur-xl border-b border-white/10">
        <div className="container-editorial h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="grid place-items-center h-8 w-8 rounded-full bg-[color:var(--cream)] text-[color:var(--ink)]"><Heart className="h-3.5 w-3.5 fill-current"/></span>
            <span className="font-display text-xl">disha</span>
          </Link>
          <a href="https://www.google.com" className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-semibold">
            <LogOut className="h-3.5 w-3.5"/>Quick exit
          </a>
        </div>
      </header>

      <main className="container-editorial py-14 md:py-24">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[color:var(--coral)]/20 text-[color:var(--coral)] px-3 py-1.5 text-xs font-semibold">
            <AlertCircle className="h-3.5 w-3.5"/>You are not alone
          </div>
          <h1 className="mt-6 font-display text-6xl md:text-8xl leading-[0.95] tracking-tight">
            If tonight feels <em className="italic text-[color:var(--coral)]">too heavy</em>, start here.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl">
            Breathe. Read slowly. Every option below is free, confidential, and staffed by trained humans.
          </p>
        </div>

        {/* Big CTAs */}
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          <a href="tel:9152987821" className="rounded-3xl bg-[color:var(--coral)] text-white p-8 md:p-10 flex flex-col justify-between min-h-[220px] hover:brightness-95 transition">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-80"><Phone className="h-3.5 w-3.5"/>Call a helpline</div>
            <div>
              <div className="font-display text-5xl md:text-6xl leading-tight">Call iCall</div>
              <div className="mt-2 opacity-90">9152 987 821 · Mon–Sat, 8am–10pm</div>
            </div>
          </a>
          <a href="#chat" className="rounded-3xl bg-[color:var(--cream)] text-[color:var(--ink)] p-8 md:p-10 flex flex-col justify-between min-h-[220px] hover:brightness-95 transition">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-70"><MessageSquare className="h-3.5 w-3.5"/>Chat now</div>
            <div>
              <div className="font-display text-5xl md:text-6xl leading-tight">Chat with a counselor</div>
              <div className="mt-2 opacity-70">Median response: 90 seconds</div>
            </div>
          </a>
        </div>

        {/* helplines */}
        <section className="mt-20">
          <h2 className="font-display text-3xl md:text-4xl">India-wide helplines</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {lines.map((l) => (
              <div key={l.n} className="rounded-2xl bg-white/5 border border-white/10 p-5 flex items-center justify-between">
                <div>
                  <div className="font-semibold">{l.n}</div>
                  <div className="text-xs text-white/60">{l.when} · {l.lang}</div>
                </div>
                <a href={`tel:${l.num}`} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 text-sm font-semibold">
                  <Phone className="h-3.5 w-3.5"/>{l.num}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Safety plan */}
        <section className="mt-20 grid gap-10 lg:grid-cols-2">
          <div>
            <div className="text-xs uppercase tracking-widest text-white/60">Safety plan</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl leading-tight">Six small steps for the next hour.</h2>
            <p className="mt-4 text-white/60 max-w-md">You don't have to solve tonight. Just get through the next 60 minutes.</p>
          </div>
          <ol className="space-y-4">
            {[
              "Put distance between you and anything unsafe. Move rooms, if you can.",
              "Splash cold water on your face. Twice. Slowly.",
              "Text one person: 'Not okay tonight. Stay on the phone?'",
              "Play the same familiar song on loop.",
              "Wrap yourself in a blanket. Weight helps.",
              "Call a helpline — you don't have to know what to say.",
            ].map((s, i) => (
              <li key={i} className="flex gap-4 rounded-2xl bg-white/5 border border-white/10 p-5">
                <div className="grid place-items-center h-9 w-9 rounded-full bg-[color:var(--coral)] text-white font-semibold shrink-0">{i + 1}</div>
                <div>{s}</div>
              </li>
            ))}
          </ol>
        </section>

        {/* Nearby */}
        <section className="mt-20">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/60"><MapPin className="h-3.5 w-3.5"/>Nearby help centers</div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {[
              { n: "NIMHANS", c: "Bangalore · 3.4 km" },
              { n: "Manas Foundation", c: "Delhi · 5.1 km" },
              { n: "Mpower Center", c: "Mumbai · 2.8 km" },
            ].map((p) => (
              <div key={p.n} className="rounded-2xl bg-white/5 border border-white/10 p-5">
                <div className="font-semibold">{p.n}</div>
                <div className="text-xs text-white/60 mt-1">{p.c}</div>
                <a className="mt-3 inline-flex items-center gap-1.5 text-sm">Directions <ArrowRight className="h-3.5 w-3.5"/></a>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-24 pt-8 border-t border-white/10 text-xs text-white/50 flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5"/>DISHA is not an emergency service. If life is in immediate danger, call 112.
        </footer>
      </main>
    </div>
  );
}
