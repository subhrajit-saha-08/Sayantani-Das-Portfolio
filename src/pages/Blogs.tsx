import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Clock, Search, User } from "lucide-react";
import { POSTS, SITE, type Post } from "../data";
import { PageBanner } from "../components/Layout";
import { cn } from "../utils/cn";

const cats = ["All Posts", ...Array.from(new Set(POSTS.map((p) => p.category)))];

function ArticleReader({
  post,
  onBack,
  onSelect,
}: {
  post: Post;
  onBack: () => void;
  onSelect: (id: number) => void;
}) {
  const currentIdx = POSTS.findIndex((p) => p.id === post.id);
  const nextPost = POSTS[(currentIdx + 1) % POSTS.length];

  return (
    <div className="page-enter bg-cream">
      <article className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
        <button
          onClick={onBack}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-blush-deep bg-white px-4 py-2 text-sm font-medium text-plum transition hover:border-rose hover:text-rose"
        >
          <ArrowLeft size={16} /> Back to all blogs
        </button>

        {/* Upper section: Category, Hardcoded Author Name & Read Time */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full bg-blush-deep px-3.5 py-1 font-medium uppercase tracking-wider text-rose">
            {post.category}
          </span>
          <span className="flex items-center gap-1.5 font-medium text-plum">
            <User size={14} className="text-rose" /> By {SITE.name}
          </span>
          <span className="text-mute">•</span>
          <span className="flex items-center gap-1.5 text-mute">
            <Clock size={14} /> {post.read}
          </span>
        </div>

        <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-plum sm:text-4xl">
          {post.title}
        </h1>

        <div className="mt-4 flex items-center gap-3 border-b border-blush-deep pb-6 text-sm text-mute">
          <span>
            Written by <strong className="font-medium text-plum">{SITE.name}</strong> · {SITE.role}
          </span>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-blush-deep bg-white shadow-md">
          <img src={post.image} alt={post.title} className="h-64 w-full object-cover sm:h-80" />
        </div>

        {/* Structured Article Body */}
        <div className="mt-10 space-y-5 leading-relaxed text-ink/90">
          {post.content.map((block, i) => {
            if (block.type === "heading") {
              return (
                <h2 key={i} className="pt-4 font-serif text-2xl font-semibold leading-snug text-plum">
                  {block.text}
                </h2>
              );
            }
            if (block.type === "p") {
              return (
                <p key={i} className="text-[15.5px] leading-7 text-ink/85">
                  {block.text}
                </p>
              );
            }
            if (block.type === "list") {
              return (
                <ul key={i} className="space-y-2.5 pl-1">
                  {block.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-[15.5px] leading-7 text-ink/85">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              );
            }
            if (block.type === "table") {
              const [header, ...rows] = block.rows;
              return (
                <div key={i} className="my-6 overflow-x-auto rounded-2xl border border-blush-deep bg-white shadow-sm">
                  <table className="w-full border-collapse text-left text-sm">
                    {header && (
                      <thead className="bg-blush text-plum">
                        <tr>
                          {header.map((cell, cIdx) => (
                            <th key={cIdx} className="border-b border-blush-deep px-4 py-3 font-semibold">
                              {cell}
                            </th>
                          ))}
                        </tr>
                      </thead>
                    )}
                    <tbody>
                      {rows.map((row, rIdx) => (
                        <tr key={rIdx} className="border-b border-blush-deep/60 last:border-b-0">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-4 py-3 align-top text-ink/85">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
            return null;
          })}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-blush-deep pt-8">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border border-plum px-5 py-2.5 text-sm font-medium text-plum transition hover:bg-plum hover:text-white"
          >
            <ArrowLeft size={16} /> All Blogs
          </button>
          {nextPost && nextPost.id !== post.id && (
            <button
              onClick={() => onSelect(nextPost.id)}
              className="inline-flex items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-sm font-medium text-white transition hover:bg-rose"
            >
              Next: {nextPost.title.slice(0, 36)}
              {nextPost.title.length > 36 ? "…" : ""} <ArrowRight size={16} />
            </button>
          )}
        </div>
      </article>
    </div>
  );
}

export default function Blogs({ selectedPostId }: { selectedPostId?: number | null }) {
  const [cat, setCat] = useState("All Posts");
  const [q, setQ] = useState("");
  const [activePostId, setActivePostId] = useState<number | null>(selectedPostId ?? null);

  useEffect(() => {
    setActivePostId(selectedPostId ?? null);
    if (selectedPostId) {
      setCat("All Posts");
      setQ("");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [selectedPostId]);

  const list = useMemo(
    () =>
      POSTS.filter(
        (p) =>
          (cat === "All Posts" || p.category === cat) &&
          (p.title + p.excerpt + p.category).toLowerCase().includes(q.toLowerCase())
      ),
    [cat, q]
  );

  const activePost = useMemo(
    () => (activePostId ? POSTS.find((p) => p.id === activePostId) ?? null : null),
    [activePostId]
  );

  const openPost = (id: number) => {
    setActivePostId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (activePost) {
    return (
      <ArticleReader
        post={activePost}
        onBack={() => {
          setActivePostId(null);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onSelect={openPost}
      />
    );
  }

  return (
    <div className="page-enter">
      <PageBanner
        eyebrow="Read & learn"
        title="Published Blogs"
        text="Search-optimised, research-driven articles across finance, insurance, mobility, lifestyle and more."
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
                className="group flex flex-col overflow-hidden rounded-3xl border border-blush-deep bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-plum/10"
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
                  {/* Upper section: Hardcoded Author Name + Read Time */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="flex items-center gap-1.5 font-medium text-plum">
                      <User size={13} className="text-rose" /> {SITE.name}
                    </span>
                    <span className="flex items-center gap-1.5 text-mute">
                      <Clock size={13} /> {p.read}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-plum">{p.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-mute">{p.excerpt}</p>
                  <button
                    onClick={() => openPost(p.id)}
                    className="mt-auto flex items-center gap-1 pt-5 text-sm font-medium text-rose hover:gap-2"
                  >
                    Read article <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
