import { createFileRoute } from "@tanstack/react-router";
import { Eyebrow, Chip, PageHero } from "@/components/ui-bits";
import { Search, Filter, MapPin, Languages, Star, CheckCircle2, Calendar, Video, MessageSquare } from "lucide-react";

export const Route = createFileRoute("/counselors")({
  head: () => ({
    meta: [
      { title: "Find a counselor · DISHA" },
      { name: "description", content: "Verified, adolescent-trained therapists across India. Filter by concern, language, price and availability." },
      { property: "og:title", content: "Find a counselor · DISHA" },
      { property: "og:description", content: "Verified, adolescent-trained therapists across India." },
    ],
  }),
  component: Counselors,
});

const U = (id: string, w = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const list = [
  { name: "Dr. Ananya Rao", city: "Bangalore", lang: "English, Kannada, Hindi", spec: ["Adolescent CBT", "Exam stress"], years: 12, rate: 1200, r: 4.9, next: "Today, 6:30 pm", img: U("photo-1573496359142-b8d87734a5a2", 700), tint: "var(--butter)" },
  { name: "Mihir Sen", city: "Kolkata", lang: "Bangla, English", spec: ["Academic pressure", "Family"], years: 8, rate: 900, r: 4.8, next: "Tomorrow, 9:00 am", img: U("photo-1544005313-94ddf0286df2", 700), tint: "var(--mint)" },
  { name: "Farah Qureshi", city: "Delhi", lang: "Hindi, English, Urdu", spec: ["Anxiety", "Sleep"], years: 10, rate: 1100, r: 5.0, next: "Today, 8:15 pm", img: U("photo-1580489944761-15a19d654956", 700), tint: "var(--lavender)" },
  { name: "Rohan Iyer", city: "Chennai", lang: "Tamil, English", spec: ["LGBTQ+ youth", "Identity"], years: 6, rate: 850, r: 4.9, next: "Fri, 5:00 pm", img: U("photo-1607746882042-944635dfe10e", 700), tint: "var(--coral)" },
  { name: "Ishita Kapoor", city: "Mumbai", lang: "English, Marathi, Hindi", spec: ["Trauma-informed", "Bullying"], years: 14, rate: 1500, r: 4.9, next: "Sat, 11:00 am", img: U("photo-1580489944761-15a19d654956", 700), tint: "var(--mint)" },
  { name: "Aravind Nair", city: "Kochi", lang: "Malayalam, English", spec: ["Career pressure"], years: 9, rate: 1000, r: 4.8, next: "Today, 7:00 pm", img: U("photo-1519085360753-af0119f7cbe7", 700), tint: "var(--lavender)" },
];

function Counselors() {
  return (
    <main>
      <PageHero
        eyebrow="Counselors"
        title={<>Find your <em className="italic">person</em>.</>}
        subtitle="Every therapist here is licensed, background-checked and trained in adolescent care. First session with any counselor is free if your school is a partner."
      />

      <section className="container-editorial pb-10">
        {/* Search + filter bar */}
        <div className="rounded-3xl border border-border bg-card p-4 md:p-5 grid gap-3 md:grid-cols-12 items-center">
          <div className="md:col-span-5 flex items-center gap-2 px-4 py-3 rounded-2xl bg-secondary/60">
            <Search className="h-4 w-4 text-muted-foreground"/>
            <input placeholder="What are you carrying? (e.g. 'panic before exams')" className="flex-1 bg-transparent focus:outline-none text-sm"/>
          </div>
          <div className="md:col-span-5 grid grid-cols-3 gap-2">
            <select className="rounded-2xl bg-secondary/60 px-4 py-3 text-sm"><option>Any city</option><option>Bangalore</option><option>Delhi</option><option>Mumbai</option></select>
            <select className="rounded-2xl bg-secondary/60 px-4 py-3 text-sm"><option>Any language</option><option>English</option><option>Hindi</option><option>Tamil</option></select>
            <select className="rounded-2xl bg-secondary/60 px-4 py-3 text-sm"><option>Any budget</option><option>Free</option><option>Under ₹1000</option><option>Under ₹1500</option></select>
          </div>
          <button className="md:col-span-2 rounded-2xl bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold inline-flex items-center justify-center gap-1.5">
            <Filter className="h-4 w-4"/>Filter
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {["Available today", "Free with school", "Under ₹1000", "Trauma-informed", "LGBTQ+ affirming", "Female counselor"].map((c) => (
            <Chip key={c}>{c}</Chip>
          ))}
        </div>
      </section>

      <section className="container-editorial pb-24">
        <div className="flex items-end justify-between mb-6">
          <div className="text-sm text-muted-foreground">{list.length} counselors match · sorted by fit</div>
          <select className="rounded-full bg-card border border-border px-3 py-1.5 text-xs">
            <option>Best fit</option><option>Soonest</option><option>Lowest price</option>
          </select>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {list.map((c) => (
            <article key={c.name} className="rounded-3xl border border-border bg-card overflow-hidden group">
              <div className="grid grid-cols-5">
                <div className="col-span-2 relative aspect-[4/5]" style={{ background: c.tint }}>
                  <img src={c.img} alt={c.name} className="absolute inset-0 h-full w-full object-cover mix-blend-multiply group-hover:scale-105 transition duration-700"/>
                </div>
                <div className="col-span-3 p-6 flex flex-col">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <div className="font-display text-2xl leading-tight">{c.name}</div>
                        <CheckCircle2 className="h-4 w-4 text-[color:var(--teal)] fill-current"/>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1"><MapPin className="h-3 w-3"/>{c.city}</div>
                    </div>
                    <div className="text-sm inline-flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-current text-[color:var(--coral)]"/>{c.r}</div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {c.spec.map((s) => (<Chip key={s}>{s}</Chip>))}
                  </div>
                  <div className="mt-3 text-xs text-muted-foreground flex items-center gap-1.5"><Languages className="h-3 w-3"/>{c.lang}</div>
                  <div className="mt-auto pt-5 flex items-center justify-between border-t border-border mt-4">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Next slot</div>
                      <div className="text-sm font-semibold">{c.next}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Session</div>
                      <div className="text-sm font-semibold">₹{c.rate}</div>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button className="flex-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold px-3 py-2.5 inline-flex items-center justify-center gap-1.5"><Calendar className="h-3.5 w-3.5"/>Book</button>
                    <button className="rounded-full border border-border text-xs font-semibold px-3 py-2.5 inline-flex items-center gap-1.5"><Video className="h-3.5 w-3.5"/>Video</button>
                    <button className="rounded-full border border-border text-xs font-semibold px-3 py-2.5 inline-flex items-center gap-1.5"><MessageSquare className="h-3.5 w-3.5"/>Chat</button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
