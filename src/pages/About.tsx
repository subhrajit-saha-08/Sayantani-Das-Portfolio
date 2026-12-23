import { CheckCircle2 } from "lucide-react";
import { IMG, SITE, type Page } from "../data";
import { Btn, PageBanner, SectionTitle } from "../components/Layout";

const skills = [
  "SEO Content Writing",
  "B2B Content Strategy",
  "On-page SEO",
  "Website Content Audit",
  "Backlink Analysis",
  "HTML5 Basics",
  "Video & Reels",
  "Infographics",
  "Wix",
  "WordPress",
];

const journey = [
  { year: "Now", title: "BFSI Content Developer", text: "Creating SEO blogs, location pages, product pages and guides for leading finance and insurance brands." },
  { year: "Project", title: "Website Content Audit", text: "Audited around 500 URLs for Bajaj Housing Finance Limited — data validation, on-page SEO, content evaluation and backlink analysis." },
  { year: "Growth", title: "Audio-Visual Content", text: "Expanded into videos, images and infographics to help brands boost social media reach and engagement." },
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
              className="relative h-[460px] w-full rounded-3xl object-cover shadow-xl"
            />
          </div>
        </div>
        <div className="space-y-5 leading-relaxed text-mute md:col-span-3">
          <h2 className="font-serif text-3xl font-semibold text-plum">
            Hi, I'm {SITE.name.split(" ")[0]} — a storyteller for finance.
          </h2>
          <p>
            I am a Content Developer with 1 year and 10 months of experience in creating SEO-optimised blogs
            and articles for multiple esteemed BFSI clients, including HDFC Life, Bajaj Broking, Poonawalla
            Fincorp, Groww, ClearTax, Navi and Acko. In addition to written content, I specialise in
            developing audio-visual content such as videos, images and infographics, helping clients boost
            their social media reach and engagement.
          </p>
          <p>
            My expertise lies in helping businesses drive website traffic by optimising blogs, articles,
            location pages, product pages and guides to rank higher on Google's SERP — ultimately converting
            traffic into leads. With a solid understanding of HTML5 syntax, I am adept at structuring and
            developing content for webpages. I also have hands-on experience with content management systems
            like Wix and WordPress.
          </p>
          <p>
            As an SEO content developer and B2B content strategist, I assist companies in achieving their
            content marketing objectives by delivering the right message to the right audience through a
            proven framework.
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
