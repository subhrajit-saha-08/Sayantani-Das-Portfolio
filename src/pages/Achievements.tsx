import { useEffect, useMemo, useState } from "react";
import { Award, BadgeCheck, CalendarDays, Eye, Trophy, X } from "lucide-react";
import { ACHIEVEMENTS, type Achievement, type Page } from "../data";
import { Btn, PageBanner } from "../components/Layout";
import { cn } from "../utils/cn";

const categories = ["All", "Certificate", "Recognition", "Milestone"] as const;

const categoryIcon = {
  Certificate: BadgeCheck,
  Recognition: Award,
  Milestone: Trophy,
} as const;

export default function Achievements({ go }: { go: (p: Page) => void }) {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const [preview, setPreview] = useState<Achievement | null>(null);

  useEffect(() => {
    if (!preview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview]);

  const list = useMemo(
    () => (cat === "All" ? ACHIEVEMENTS : ACHIEVEMENTS.filter((a) => a.category === cat)),
    [cat]
  );

  return (
    <div className="page-enter">
      <PageBanner
        eyebrow="Credentials & Milestones"
        title="Achievements"
        text="Certifications, brand recognitions and career milestones across BFSI content and SEO."
      />

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition",
                cat === c
                  ? "border-plum bg-plum text-white"
                  : "border-blush-deep bg-white text-ink/80 hover:border-rose hover:text-rose"
              )}
            >
              {c === "All" ? "All Achievements" : `${c}s`}
            </button>
          ))}
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {list.map((item) => {
            const Icon = categoryIcon[item.category];
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-blush-deep bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-plum/10"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-plum/45 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-rose shadow-sm">
                    <Icon size={13} /> {item.category}
                  </span>
                  <button
                    onClick={() => setPreview(item)}
                    className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-medium text-plum shadow-sm transition hover:bg-rose hover:text-white"
                  >
                    <Eye size={14} /> Preview
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-mute">
                    <span className="font-medium uppercase tracking-wider text-rose">{item.issuer}</span>
                    <span className="flex items-center gap-1.5">
                      <CalendarDays size={14} /> {item.date}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-xl font-semibold leading-snug text-plum">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-mute">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 rounded-3xl bg-blush px-6 py-10 text-center">
          <h3 className="font-serif text-2xl font-semibold text-plum">
            Looking for a certified BFSI content partner?
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-mute">
            Let's collaborate on SEO blogs, audits and educational finance content for your brand.
          </p>
          <div className="mt-6">
            <Btn onClick={() => go("contact")}>Get in touch</Btn>
          </div>
        </div>
      </section>

      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-plum/70 p-4 backdrop-blur-sm"
          onClick={() => setPreview(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPreview(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-plum shadow hover:bg-rose hover:text-white"
            >
              <X size={18} />
            </button>
            <img src={preview.image} alt={preview.title} className="max-h-[60vh] w-full object-cover" />
            <div className="p-6">
              <p className="text-xs font-medium uppercase tracking-wider text-rose">
                {preview.category} · {preview.issuer} · {preview.date}
              </p>
              <h4 className="mt-1 font-serif text-2xl font-semibold text-plum">{preview.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-mute">{preview.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
