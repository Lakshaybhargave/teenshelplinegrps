import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Heart, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

const nav = [
  { to: "/about", label: "About" },
  { to: "/resources", label: "Resources" },
  { to: "/community", label: "Community" },
  { to: "/counselors", label: "Counselors" },
  { to: "/parents", label: "Parents" },
  { to: "/schools", label: "Schools" },
  { to: "/journal", label: "Journal" },
  { to: "/events", label: "Events" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-background/75 border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="container-editorial flex h-16 md:h-20 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="relative grid place-items-center h-9 w-9 rounded-full bg-primary text-primary-foreground">
            <Heart className="h-4 w-4 fill-current" />
          </span>
          <span className="font-display text-2xl tracking-tight">disha</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 rounded-full border border-border/70 bg-card/60 px-2 py-1.5 backdrop-blur-md">
          {nav.map((n) => {
            const active = path === n.to || path.startsWith(n.to + "/");
            return (
              <Link
                key={n.to}
                to={n.to}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground/75 hover:text-foreground hover:bg-secondary"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/crisis"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold bg-[color:var(--coral)] text-white hover:brightness-95 transition"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            Need help now
          </Link>
          <Link
            to="/dashboard"
            className="hidden md:inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition"
          >
            Open app <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            className="lg:hidden grid place-items-center h-10 w-10 rounded-full border border-border bg-card"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border/60 bg-background/95 backdrop-blur-xl">
          <div className="container-editorial py-4 grid gap-1">
            {nav.concat([
              { to: "/assessment", label: "Self assessment" },
              { to: "/marketplace", label: "Marketplace" },
              { to: "/volunteer", label: "Volunteer" },
              { to: "/crisis", label: "Crisis support" },
              { to: "/dashboard", label: "Dashboard" },
              { to: "/profile", label: "Profile" },
              { to: "/settings", label: "Settings" },
            ]).map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="flex items-center justify-between py-3 px-2 rounded-lg hover:bg-secondary text-base font-medium"
              >
                {n.label}
                <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  const cols = [
    {
      title: "Explore",
      links: [
        ["Home", "/"],
        ["About", "/about"],
        ["Resources", "/resources"],
        ["Community", "/community"],
      ],
    },
    {
      title: "Care",
      links: [
        ["Find a counselor", "/counselors"],
        ["Self assessment", "/assessment"],
        ["Mood journal", "/journal"],
        ["Crisis support", "/crisis"],
      ],
    },
    {
      title: "For",
      links: [
        ["Teenagers", "/community"],
        ["Parents hub", "/parents"],
        ["Schools", "/schools"],
        ["Counselors", "/counselors"],
      ],
    },
    {
      title: "More",
      links: [
        ["Marketplace", "/marketplace"],
        ["Events", "/events"],
        ["Volunteer", "/volunteer"],
        ["Assessment", "/assessment"],
      ],
    },
  ];
  return (
    <footer className="mt-24 bg-[color:var(--ink)] text-[color:var(--cream)]">
      <div className="container-editorial py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <span className="grid place-items-center h-9 w-9 rounded-full bg-[color:var(--cream)] text-[color:var(--ink)]">
                <Heart className="h-4 w-4 fill-current" />
              </span>
              <span className="font-display text-3xl">disha</span>
            </div>
            <p className="mt-6 max-w-md text-[color:var(--cream)]/75 text-lg leading-relaxed">
              A safe, modern space for young India to feel understood — built
              with counselors, teachers, parents, and students.
            </p>
            <form className="mt-8 flex items-center gap-2 max-w-md rounded-full border border-white/15 bg-white/5 p-1.5">
              <input
                type="email"
                placeholder="you@school.edu"
                className="flex-1 bg-transparent px-4 py-2 text-sm placeholder:text-white/40 focus:outline-none"
              />
              <button className="rounded-full bg-[color:var(--cream)] text-[color:var(--ink)] px-4 py-2 text-sm font-semibold">
                Join newsletter
              </button>
            </form>
          </div>
          {cols.map((c) => (
            <div key={c.title} className="md:col-span-2">
              <div className="eyebrow text-white/50">{c.title}</div>
              <ul className="mt-4 space-y-2.5">
                {c.links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="text-[color:var(--cream)]/85 hover:text-[color:var(--cream)] text-sm">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-sm text-white/50">
          <div>© {new Date().getFullYear()} DISHA Wellness Foundation · Made with care in India</div>
          <div className="flex gap-6">
            <Link to="/">Privacy</Link>
            <Link to="/">Community guidelines</Link>
            <Link to="/">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
