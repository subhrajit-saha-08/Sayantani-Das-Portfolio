import { useEffect, useMemo, useState } from "react";
import { Search, Clock, CalendarDays, ArrowRight } from "lucide-react";
import { POSTS } from "../data";
import { PageBanner } from "../components/Layout";
import { cn } from "../utils/cn";

const cats = ["All Posts", ...Array.from(new Set(POSTS.map((p) => p.category)))];

export default function Blogs({ selectedPostId }: { selectedPostId?: number | null }) {
  const [cat, setCat] = useState("All Posts");
  const [q, setQ] = useState("");

  useEffect(() => {
    if (!selectedPostId) return;
    setCat("All Posts");
    setQ("");
    const el = document.getElementById(`post-${selectedPostId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [selectedPostId]);

  const list = useMemo(
    () =>
      POSTS.filter(
        (p) =>
          (cat === "All Posts" || p.category === cat) &&
          (p.title + p.excerpt).toLowerCase().includes(q.toLowerCase())
      ),
    [cat, q]
  );

  return (
    <div className="page-enter">
      <PageBanner
        eyebrow="Read & learn"
        title="Published Blogs"
        text="A selection of articles written for leading BFSI brands — clear, helpful and built to rank."
      />

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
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
                {c}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-mute" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-full border border-blush-deep bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-rose focus:ring-2 focus:ring-rose/20"
            />
          </div>
        </div>

        {list.length === 0 ? (
          <p className="py-20 text-center text-mute">No articles found. Try a different search.</p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <article
                key={p.id}
                id={`post-${p.id}`}
                className={cn(
                  "group flex flex-col overflow-hidden rounded-3xl border border-blush-deep bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-plum/10",
                  selectedPostId === p.id && "ring-2 ring-rose/50"
                )}
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-rose">
                    {p.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-4 text-xs text-mute">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays size={14} /> {p.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} /> {p.read}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-plum">{p.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-mute">{p.excerpt}</p>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="mt-auto flex items-center gap-1 pt-5 text-sm font-medium text-rose hover:gap-2"
                  >
                    Read article <ArrowRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
