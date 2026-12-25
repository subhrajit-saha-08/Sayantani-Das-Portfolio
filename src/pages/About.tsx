import { CheckCircle2 } from "lucide-react";
import { IMG, SITE, type Page } from "../data";
import { Btn, PageBanner, SectionTitle } from "../components/Layout";

const skills = [
  "On-Page & Off-Page SEO",
  "SEO Blogs & Articles",
  "Technical Content Writing",
  "Copywriting & Brand Messaging",
  "Social Media Content",
  "Academic Writing",
  "Keyword Research",
  "Search Intent Mapping",
  "Competitor Content Analysis",
  "Content Strategy & Calendars",
  "Proofreading & Editing",
  "Readability Optimisation",
];

const journey = [
  {
    year: "Focus",
    title: "Senior SEO Content Writer & Content Developer",
    text: "Creating research-driven, audience-focused and search-optimised content across diverse industries — aligning every piece with brand objectives, search intent and audience expectations.",
  },
  {
    year: "Strategy",
    title: "Content Strategy & Editorial Planning",
    text: "Building keyword research frameworks, competitor content analyses, search intent mapping and editorial calendars that turn organic search into a consistent growth channel.",
  },
  {
    year: "Craft",
    title: "Technical, Copywriting & Social Content",
    text: "Transforming complex subjects into engaging blogs, landing pages, product guides, email copy and social campaigns across LinkedIn, Instagram and Facebook.",
  },
];

export default function About({ go }: { go: (p: Page) => void }) {
  return (
    <div className="page-enter">
      <PageBanner
        eyebrow="Get to know me"
        title="About Me"
        text="The person behind the words — and the strategy behind every article."
      />

      <section className="mx-auto grid max-w-6xl items-start gap-12 px-5 py-20 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -bottom-4 -left-4 h-full w-full rounded-3xl bg-blush-deep" />
            <img
              src={IMG.portrait2}
              alt={SITE.name}
              loading="lazy"
              decoding="async"
              className="relative h-[460px] w-full rounded-3xl object-cover shadow-xl"
            />
          </div>
        </div>
        <div className="space-y-5 leading-relaxed text-mute md:col-span-3">
          <h2 className="font-serif text-3xl font-semibold text-plum">
            Writing content that ranks and resonates.
          </h2>
          <p>
            I'm a Senior SEO Content Writer and Content Developer with 4+ years of experience in creating
            research-driven, audience-focused and search-optimised content across diverse industries.
          </p>
          <p>
            My expertise spans on-page and off-page SEO, technical content writing, copywriting, social media
            content and academic writing. I specialise in simplifying complex subjects and transforming them
            into engaging content that informs, persuades and connects with the target audience.
          </p>
          <p>
            With a strong foundation in research, keyword optimisation, content strategy and storytelling, I
            create content that aligns with brand objectives, search intent and audience expectations.
          </p>
          <p>
            Whether it's an SEO-driven blog, a compelling website copy, a technical article or a social media
            campaign, my approach combines creativity with strategic thinking to deliver meaningful content.
          </p>
          <div className="pt-2">
            <Btn onClick={() => go("contact")}>Work with me</Btn>
          </div>
        </div>
      </section>

      <section className="bg-blush py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle eyebrow="My toolkit" title="Skills & Expertise" />
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((s) => (
              <span
                key={s}
                className="flex items-center gap-2 rounded-full border border-rose/30 bg-white px-5 py-2.5 text-sm text-plum shadow-sm"
              >
                <CheckCircle2 size={16} className="text-rose" /> {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20">
        <SectionTitle eyebrow="My path" title="Journey & Highlights" />
        <div className="relative space-y-8 border-l-2 border-champagne/50 pl-8">
          {journey.map((j) => (
            <div key={j.title} className="relative">
              <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-cream bg-rose" />
              <p className="text-xs font-semibold uppercase tracking-widest text-rose">{j.year}</p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-plum">{j.title}</h3>
              <p className="mt-2 leading-relaxed text-mute">{j.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
