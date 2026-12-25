import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, Mail, Phone, ArrowUp, ArrowUpRight } from "lucide-react";
import { Linkedin } from "./Social";
import { NAV, SITE, type Page } from "../data";
import { cn } from "../utils/cn";

type NavFn = (p: Page) => void;

export function Header({ page, go }: { page: Page; go: NavFn }) {
  const [open, setOpen] = useState(false);
  const nav = (p: Page) => {
    setOpen(false);
    go(p);
  };
  return (
    <header className="sticky top-0 z-50 border-b border-blush-deep/70 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <button onClick={() => nav("home")} className="text-left leading-tight" aria-label="Home">
          <span className="block font-serif text-xl font-semibold tracking-wide text-plum sm:text-2xl">
            {SITE.name}
          </span>
          <span className="block text-[10px] font-medium uppercase tracking-[0.28em] text-rose">
            {SITE.role}
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => nav(n.id)}
              className={cn(
                "rounded-full px-4 py-2 text-sm transition",
                n.id === "contact"
                  ? "ml-2 bg-plum text-white hover:bg-rose"
                  : page === n.id
                  ? "bg-blush-deep font-medium text-plum"
                  : "text-ink/80 hover:bg-blush hover:text-plum"
              )}
            >
              {n.label}
            </button>
          ))}
        </nav>

        <button
          className="rounded-full p-2 text-plum lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-blush-deep bg-cream px-5 pb-5 pt-2 lg:hidden">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => nav(n.id)}
              className={cn(
                "block w-full rounded-xl px-4 py-3 text-left text-base",
                page === n.id ? "bg-blush-deep font-medium text-plum" : "text-ink/80"
              )}
            >
              {n.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer({ go }: { go: NavFn }) {
  return (
    <footer className="bg-plum text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl text-white">{SITE.name}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.25em] text-champagne">{SITE.role}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{SITE.tagline}.</p>
          <div className="mt-5 flex gap-3">
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition hover:border-rose hover:bg-rose"
              aria-label="LinkedIn profile"
            >
              <Linkedin />
            </a>
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">Explore</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.id}>
                <button onClick={() => go(n.id)} className="transition hover:text-champagne">
                  {n.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">Let's talk</p>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 transition hover:text-champagne">
                <Mail size={16} className="text-champagne" /> {SITE.email}
              </a>
            </li>
            <li>
              <a href={`tel:${SITE.phone.replace(/\s+/g, "")}`} className="flex items-center gap-3 transition hover:text-champagne">
                <Phone size={16} className="text-champagne" /> {SITE.phone}
              </a>
            </li>
          </ul>
          <button
            onClick={() => go("contact")}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-rose px-5 py-2.5 text-sm font-medium text-white transition hover:bg-rose-dark"
          >
            Start a project <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/70">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </div>
      <BackToTop />
    </footer>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 450);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-blush-deep bg-white/95 text-plum shadow-lg shadow-plum/15 backdrop-blur transition hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-white"
    >
      <ArrowUp size={18} />
    </button>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  text,
  center = true,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={cn("mb-10 max-w-2xl", center && "mx-auto text-center")}>
      {eyebrow && <p className="mb-2 font-script text-2xl text-rose">{eyebrow}</p>}
      <h2 className={cn("font-serif text-3xl font-semibold sm:text-4xl", light ? "text-white" : "text-plum")}>
        {title}
      </h2>
      <div className={cn("mt-4 h-0.5 w-14 bg-champagne", center && "mx-auto")} />
      {text && <p className={cn("mt-4 leading-relaxed", light ? "text-white/80" : "text-mute")}>{text}</p>}
    </div>
  );
}

export function PageBanner({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blush via-blush-deep/60 to-cream">
      <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-rose/10" />
      <div className="pointer-events-none absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-champagne/15" />
      <div className="relative mx-auto max-w-6xl px-5 py-16 text-center sm:py-20">
        <p className="font-script text-2xl text-rose">{eyebrow}</p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-plum sm:text-5xl">{title}</h1>
        <div className="mx-auto mt-5 h-0.5 w-14 bg-champagne" />
        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-mute">{text}</p>
      </div>
    </section>
  );
}

export function Btn({
  children,
  onClick,
  variant = "primary",
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "outline" | "light";
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-medium transition",
        variant === "primary" && "bg-plum text-white shadow-md shadow-plum/20 hover:bg-rose",
        variant === "outline" && "border border-plum text-plum hover:bg-plum hover:text-white",
        variant === "light" && "bg-white text-plum hover:bg-champagne hover:text-white"
      )}
    >
      {children}
    </button>
  );
}
