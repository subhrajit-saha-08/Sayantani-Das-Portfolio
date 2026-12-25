import {
  ArrowRight,
  Check,
  Compass,
  FileCode2,
  PenLine,
  SearchCheck,
  Share2,
  Sparkles,
} from "lucide-react";
import { CLIENTS, IMG, POST_SUMMARIES, SERVICES, SITE, STATS, type Page } from "../data";
import { Btn, SectionTitle } from "../components/Layout";
import { Reveal, StatCounter } from "../components/Reveal";

const icons = {
  search: SearchCheck,
  code: FileCode2,
  pen: PenLine,
  share: Share2,
  compass: Compass,
  sparkles: Sparkles,
} as const;

export default function Home({ go }: { go: (p: Page, postId?: number) => void }) {
  return (
    <div className="page-enter">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blush via-cream to-blush-deep/50">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-rose/10" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 translate-x-1/3 translate-y-1/3 rounded-full bg-champagne/20" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-2 md:py-24">
          <div className="order-2 text-center md:order-1 md:text-left">
            <p className="hero-stagger-1 font-script text-3xl text-rose">Hello, I'm {SITE.name.split(" ")[0]}</p>
            <h1 className="hero-stagger-2 mt-2 font-serif text-4xl font-semibold leading-tight text-plum sm:text-5xl lg:text-6xl">
              Making content <span className="italic text-rose">rank</span>, engage and convert.
            </h1>
            <p className="hero-stagger-3 mx-auto mt-6 max-w-lg leading-relaxed text-mute md:mx-0">
              I'm an SEO Content Writer and Content Developer specialising in writing engaging content for
              websites, blogs, and social media platforms. I create search-optimised, audience-focused
              content that strengthens brand visibility and drives engagement.
            </p>
            <div className="hero-stagger-4 mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
              <Btn onClick={() => go("blogs")}>
                View my work <ArrowRight size={16} />
              </Btn>
              <Btn variant="outline" onClick={() => go("contact")}>
                Let's collaborate
              </Btn>
            </div>
          </div>

          <div className="order-1 flex justify-center md:order-2">
            <div className="relative">
              <div className="absolute -inset-3 rounded-t-full rounded-b-3xl border-2 border-champagne/60" />
              <img
                src={IMG.portrait}
                alt={SITE.name}
                className="relative h-[400px] w-[290px] rounded-t-full rounded-b-3xl object-cover shadow-2xl shadow-plum/20 sm:h-[480px] sm:w-[350px]"
              />
              <div className="float-slow absolute bottom-10 left-2 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl sm:-left-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blush-deep text-rose">
                  <Sparkles size={20} />
                </span>
                <div className="leading-tight">
                  <p className="font-serif text-lg font-semibold text-plum">{STATS[0].value} years</p>
                  <p className="text-xs text-mute">SEO & content</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto -mt-8 max-w-4xl px-5">
        <div className="relative z-10 grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-blush-deep shadow-xl shadow-plum/10 sm:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.label} className="bg-white px-4 py-7 text-center">
              <p className="font-serif text-4xl font-semibold text-rose">
                <StatCounter value={s.value} />
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-mute">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CLIENTS */}
      <section className="mx-auto max-w-6xl px-5 pb-6 pt-16 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-mute">Trusted by leading brands</p>
        <div className="marquee-wrap relative mt-7 overflow-hidden py-2">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-cream to-transparent sm:w-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-cream to-transparent sm:w-20" />
          <div className="animate-marquee flex w-max items-center gap-4">
            {[...CLIENTS, ...CLIENTS].map((c, idx) => (
              <span
                key={`${c}-${idx}`}
                className="whitespace-nowrap rounded-full border border-blush-deep bg-white px-6 py-2.5 font-serif text-lg text-plum/85 shadow-sm transition hover:border-rose/40 hover:text-plum sm:text-xl"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CREATIONS */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <Reveal>
          <SectionTitle eyebrow="Featured" title="My Creations at a Glance" />
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {POST_SUMMARIES.slice(0, 4).map((p, idx) => (
            <Reveal key={p.id} delay={idx * 70} className="flex">
              <article className="group flex flex-1 flex-col overflow-hidden rounded-3xl border border-blush-deep bg-white shadow-sm transition hover:shadow-xl hover:shadow-plum/10 sm:flex-row">
                <div className="h-52 overflow-hidden sm:h-auto sm:w-2/5">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="w-fit rounded-full bg-blush px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-rose">
                      {p.category}
                    </span>
                    <span className="text-xs font-medium text-plum/80">By {SITE.name}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-semibold leading-snug text-plum">{p.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-mute">{p.excerpt}</p>
                  <button
                    onClick={() => go("blogs", p.id)}
                    className="mt-auto flex items-center gap-1 pt-4 text-sm font-medium text-rose hover:gap-2"
                  >
                    Read more <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Btn onClick={() => go("blogs")}>See all published blogs</Btn>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <Reveal>
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-5">
        <div className="relative md:col-span-2">
          <img
            src={IMG.desk}
            alt="Writing workspace"
            loading="lazy"
            decoding="async"
            className="h-80 w-full rounded-3xl object-cover shadow-lg md:h-[420px]"
          />
          <div className="absolute -bottom-5 -right-3 hidden rounded-2xl bg-plum px-6 py-4 text-white shadow-xl sm:block">
            <p className="font-serif text-lg italic">"Clarity converts."</p>
          </div>
        </div>
        <div className="md:col-span-3 md:pl-6">
          <p className="font-script text-2xl text-rose">A little about me</p>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-plum sm:text-4xl">
            Writing content that ranks and resonates
          </h2>
          <div className="mt-4 h-0.5 w-14 bg-champagne" />
          <p className="mt-5 leading-relaxed text-mute">
            I'm a Senior SEO Content Writer and Content Developer with 4+ years of experience in creating
            research-driven, audience-focused and search-optimised content across diverse industries.
          </p>
          <p className="mt-4 leading-relaxed text-mute">
            My expertise spans on-page and off-page SEO, technical content writing, copywriting, social media
            content and academic writing — simplifying complex subjects into engaging content that informs,
            persuades and connects.
          </p>
          <div className="mt-7">
            <Btn variant="outline" onClick={() => go("about")}>
              Read my story <ArrowRight size={16} />
            </Btn>
          </div>
        </div>
        </section>
      </Reveal>

      {/* SERVICES */}
      <section className="bg-blush py-14">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <SectionTitle
              eyebrow="What I do"
              title="Content services I offer"
              text="From search-optimised blogs to strategic copywriting, here is how I help brands grow."
            />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, idx) => {
              const Icon = icons[s.icon];
              return (
                <Reveal key={s.title} delay={idx * 65} className="flex">
                  <div className="group flex-1 rounded-3xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-rose/10">
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blush-deep text-rose transition group-hover:bg-rose group-hover:text-white">
                        <Icon size={22} />
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-plum">{s.title}</h3>
                    </div>
                    <ul className="mt-5 space-y-2 text-sm text-mute">
                      {s.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check size={15} className="mt-0.5 shrink-0 text-rose" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-rose to-rose-dark px-6 py-14 text-center text-white sm:px-12">
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-12 left-6 h-40 w-40 rounded-full bg-white/10" />
          <h2 className="relative font-serif text-3xl font-semibold sm:text-4xl">
            Have a project in mind?
          </h2>
          <p className="relative mx-auto mt-3 max-w-lg text-white/90">
            Let's create content that ranks, resonates and drives results for your brand.
          </p>
          <div className="relative mt-8">
            <Btn variant="light" onClick={() => go("contact")}>
              Get in touch <ArrowRight size={16} />
            </Btn>
          </div>
        </div>
        </section>
      </Reveal>
    </div>
  );
}
