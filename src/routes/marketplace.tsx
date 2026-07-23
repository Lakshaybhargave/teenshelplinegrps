import { createFileRoute } from "@tanstack/react-router";
import { Chip, Eyebrow, PageHero } from "@/components/ui-bits";
import { Heart, Star, ShoppingBag, Truck, Filter } from "lucide-react";

export const Route = createFileRoute("/marketplace")({
  head: () => ({
    meta: [
      { title: "Wellness marketplace · DISHA" },
      { name: "description", content: "A curated shop of teen-approved wellness goods: journals, tea, art kits, sleep sound devices, books and more." },
      { property: "og:title", content: "Wellness marketplace · DISHA" },
      { property: "og:description", content: "A curated shop of teen-approved wellness goods." },
    ],
  }),
  component: Market,
});

const U = (id: string, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const cats = ["All", "Journals", "Tea & tonics", "Art kits", "Sleep", "Books", "Meditation", "Yoga", "Aroma"];

const products = [
  { n: "The Slow Sunday Journal", p: 899, img: U("photo-1517971071642-34a2d3ecc9cd", 900), by: "Papermint Studio", r: 4.9, tint: "var(--butter)" },
  { n: "Chamomile & Rose tin", p: 549, img: U("photo-1544787219-7f47ccb76574", 900), by: "Kettl. Tea", r: 4.8, tint: "var(--coral)" },
  { n: "Watercolor starter set", p: 1499, img: U("photo-1513364776144-60967b0f800f", 900), by: "Studio Hue", r: 4.7, tint: "var(--lavender)" },
  { n: "Weighted sleep mask", p: 1299, img: U("photo-1520206183501-b80df61043c2", 900), by: "Loll & Co.", r: 4.9, tint: "var(--mint)" },
  { n: "Body kind: essays", p: 449, img: U("photo-1544947950-fa07a98d237f", 900), by: "Meher Vaswani", r: 4.9, tint: "var(--butter)" },
  { n: "Cork meditation cushion", p: 2100, img: U("photo-1545205597-3d9d02c29597", 900), by: "Ground Studio", r: 4.8, tint: "var(--mint)" },
  { n: "Lavender pillow mist", p: 699, img: U("photo-1595425964379-b4b9945b0d67", 900), by: "Field Notes", r: 4.6, tint: "var(--lavender)" },
  { n: "Handmade yoga mat", p: 2899, img: U("photo-1518611012118-696072aa579a", 900), by: "Anaha", r: 4.9, tint: "var(--coral)" },
];

function Market() {
  return (
    <main>
      <PageHero
        eyebrow="Marketplace"
        title={<>Small things for a <em className="italic">softer</em> week.</>}
        subtitle="Curated by counselors and teens on our team. Every seller vetted. 10% of every order funds free counseling for students."
      />

      <section className="container-editorial pb-8">
        <div className="flex flex-wrap gap-2">
          {cats.map((c, i) => (
            <button key={c} className={`rounded-full px-4 py-2 text-sm font-semibold ${i === 0 ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/80"}`}>{c}</button>
          ))}
        </div>
      </section>

      {/* Featured banner */}
      <section className="container-editorial pb-10">
        <div className="rounded-[2rem] overflow-hidden border border-border bg-[color:var(--mint)]/50 grid lg:grid-cols-2">
          <div className="p-10 md:p-14 flex flex-col justify-center">
            <Chip tone="coral">Featured this week</Chip>
            <h2 className="mt-4 font-display text-5xl md:text-6xl leading-[1] tracking-tight">
              The exam-week <em className="italic">care kit</em>.
            </h2>
            <p className="mt-4 text-[color:var(--ink)]/70 max-w-md">Journal, chamomile tin, sleep mask and a playlist. Free shipping on kits above ₹1500.</p>
            <div className="mt-6 flex items-center gap-3">
              <button className="rounded-full bg-[color:var(--ink)] text-[color:var(--cream)] text-sm font-semibold px-5 py-3">Shop kit — ₹1,899</button>
              <div className="text-xs text-muted-foreground flex items-center gap-1.5"><Truck className="h-3.5 w-3.5"/>Ships in 24h</div>
            </div>
          </div>
          <div className="aspect-[4/3] lg:aspect-auto">
            <img src={U("photo-1544787219-7f47ccb76574", 1600)} alt="" className="h-full w-full object-cover"/>
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="container-editorial pb-24">
        <div className="flex items-end justify-between mb-6">
          <div className="text-sm text-muted-foreground">{products.length} · curated</div>
          <button className="text-sm inline-flex items-center gap-1.5"><Filter className="h-3.5 w-3.5"/>Filter</button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <article key={p.n} className="group rounded-3xl border border-border bg-card overflow-hidden">
              <div className="relative aspect-square overflow-hidden" style={{ background: p.tint }}>
                <img src={p.img} alt={p.n} className="absolute inset-0 h-full w-full object-cover mix-blend-multiply group-hover:scale-105 transition duration-700"/>
                <button className="absolute top-3 right-3 grid place-items-center h-9 w-9 rounded-full bg-white/90 backdrop-blur"><Heart className="h-4 w-4"/></button>
              </div>
              <div className="p-5">
                <div className="text-xs text-muted-foreground">{p.by}</div>
                <div className="mt-1 font-display text-xl leading-tight">{p.n}</div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="text-sm font-semibold">₹{p.p}</div>
                  <div className="inline-flex items-center gap-1 text-xs"><Star className="h-3 w-3 fill-current text-[color:var(--coral)]"/>{p.r}</div>
                </div>
                <button className="mt-4 w-full rounded-full bg-primary text-primary-foreground text-xs font-semibold py-2.5 inline-flex items-center justify-center gap-1.5">
                  <ShoppingBag className="h-3.5 w-3.5"/>Add to bag
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
