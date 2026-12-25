// ====== Editable content: change names, text and images here ======
export const SITE = {
  name: "Sayantani Das Paul",
  role: "SEO Content Writer & Content Developer",
  tagline: "Making content rank, engage and convert",
  email: "sayantanidas1@gmail.com",
  phone: "+91 80133 72479",
  location: "India · Working with clients worldwide",
  linkedin: "https://www.linkedin.com/in/sayantani-das-55a9b888",
};

export const IMG = {
  portrait:
    "https://images.pexels.com/photos/27086922/pexels-photo-27086922.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  portrait2:
    "https://images.pexels.com/photos/39486701/pexels-photo-39486701.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  desk: "https://images.pexels.com/photos/7888655/pexels-photo-7888655.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  desk2:
    "https://images.pexels.com/photos/4186912/pexels-photo-4186912.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  stocks:
    "https://images.pexels.com/photos/6770610/pexels-photo-6770610.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  charts:
    "https://images.pexels.com/photos/41450053/pexels-photo-41450053.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  candle:
    "https://images.pexels.com/photos/35118208/pexels-photo-35118208.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  piggy:
    "https://images.pexels.com/photos/4146006/pexels-photo-4146006.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  piggy2:
    "https://images.pexels.com/photos/11624823/pexels-photo-11624823.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  notes:
    "https://images.pexels.com/photos/7120865/pexels-photo-7120865.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
};

export type Page = "home" | "about" | "blogs" | "achievements" | "contact";

export const NAV: { id: Page; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "blogs", label: "Published Blogs" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export const STATS = [
  { value: "10+", label: "Years of experience" },
  { value: "20+", label: "Brands served" },
  { value: "100+", label: "Articles published" },
];

export const CLIENTS = [
  "HDFC Life",
  "Mia by Tanishq",
  "TATA AIG",
  "Clear Tax",
  "Poonawalla Fincorp",
  "ACKO",
  "Star Health",
  "No Broker",
];

export type Service = {
  icon: "search" | "code" | "pen" | "share" | "compass" | "sparkles";
  title: string;
  items: string[];
};

export const SERVICES: Service[] = [
  {
    icon: "search",
    title: "SEO Content Writing",
    items: [
      "On-page and off-page content",
      "SEO blogs and articles",
      "Landing pages",
      "Keyword optimisation",
      "Search intent-driven content",
    ],
  },
  {
    icon: "code",
    title: "Technical Content Writing",
    items: [
      "Technical blogs and articles",
      "Industry-specific content",
      "Product guides",
    ],
  },
  {
    icon: "pen",
    title: "Copywriting",
    items: [
      "Website copy",
      "Promotional content",
      "Email marketing copy",
      "Product descriptions",
      "Brand messaging",
    ],
  },
  {
    icon: "share",
    title: "Social Media Content Writing",
    items: [
      "LinkedIn posts",
      "Instagram captions",
      "Facebook content",
    ],
  },
  {
    icon: "compass",
    title: "Content Strategy & Planning",
    items: [
      "Keyword research",
      "Competitor content analysis",
      "Content calendars",
      "Search intent mapping",
      "Editorial planning",
    ],
  },
  {
    icon: "sparkles",
    title: "Content Editing & Optimisation",
    items: [
      "Proofreading and editing",
      "Content rewriting",
      "SEO content updates",
      "Fact-checking",
      "Readability optimisation",
    ],
  },
];

export { POST_SUMMARIES, type PostMeta } from "./blogsMeta";
export type { BlogBlock } from "./blogsData";

export type Achievement = {
  id: number;
  title: string;
  issuer: string;
  date: string;
  category: "Certificate" | "Recognition" | "Milestone";
  description: string;
  image: string;
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 1,
    title: "SEO Content & Search Strategy Certification",
    issuer: "HubSpot Academy",
    date: "2024",
    category: "Certificate",
    description:
      "Certified in search-led content planning, keyword mapping, on-page optimisation and topic cluster architecture.",
    image: IMG.notes,
  },
  {
    id: 2,
    title: "500+ URLs Audited for Bajaj Housing Finance",
    issuer: "BFSI Content Project",
    date: "2024",
    category: "Milestone",
    description:
      "Completed a full-scale website content audit covering data validation, on-page SEO checks and backlink evaluation.",
    image: IMG.charts,
  },
  {
    id: 3,
    title: "Technical & Financial Writing Excellence",
    issuer: "Client Recognition · BFSI",
    date: "2024",
    category: "Recognition",
    description:
      "Recognised for turning complex insurance, mutual fund and broking topics into high-ranking, reader-friendly articles.",
    image: IMG.desk,
  },
  {
    id: 4,
    title: "Content Marketing & Analytics Fundamentals",
    issuer: "Google Digital Garage",
    date: "2023",
    category: "Certificate",
    description:
      "Completed training in content performance tracking, organic search growth and audience-focused digital storytelling.",
    image: IMG.desk2,
  },
];
