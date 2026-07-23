import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow">{children}</div>;
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-3 font-display text-4xl md:text-6xl leading-[1.02] tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-lg md:text-xl text-muted-foreground max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function Chip({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "coral" | "teal" | "mint" | "lavender" }) {
  const tones: Record<string, string> = {
    default: "bg-secondary text-foreground",
    coral: "bg-[color:var(--coral)]/15 text-[color:var(--coral)]",
    teal: "bg-[color:var(--teal)]/15 text-[color:var(--teal)]",
    mint: "bg-[color:var(--mint)]/25 text-[color:var(--ink)]",
    lavender: "bg-[color:var(--lavender)]/25 text-[color:var(--ink)]",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle: ReactNode;
  image?: string;
}) {
  return (
    <section className="container-editorial pt-14 md:pt-20 pb-10 md:pb-14">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-4 font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight max-w-5xl">
        {title}
      </h1>
      <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl">
        {subtitle}
      </p>
      {image && (
        <div className="mt-10 md:mt-14 overflow-hidden rounded-3xl border border-border">
          <img src={image} alt="" className="w-full h-[42vh] md:h-[56vh] object-cover" />
        </div>
      )}
    </section>
  );
}
