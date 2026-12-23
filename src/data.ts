// ====== Editable content: change names, text and images here ======
export const SITE = {
  name: "Sayantani Das Paul",
  role: "SEO Content Writer & Content Developer",
  tagline: "Making content rank, engage and convert",
  email: "hello@ananyasharma.com",
  phone: "+91 98765 43210",
  location: "India · Working with clients worldwide",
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

export type Post = {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  read: string;
  image: string;
};

export const POSTS: Post[] = [
  {
    id: 1,
    title: "Union Budget 2024: Key Highlights & Takeaways",
    excerpt:
      "The Union Budget is always one of the most anticipated events in India, for businesses and the general public alike. Here is what changed and what it means for you.",
    category: "Economy",
    date: "Aug 2, 2024",
    read: "4 min read",
    image: IMG.charts,
  },
  {
    id: 2,
    title: "Skyrocket Your Wealth with These Top Stock Market Investment Tips",
    excerpt:
      "Stock market investing has become one of the most attractive asset classes among the young generation. Learn how compounding can work in your favour.",
    category: "Investing",
    date: "Jul 18, 2024",
    read: "6 min read",
    image: IMG.stocks,
  },
  {
    id: 3,
    title: "How to Choose the Right Type of Mutual Fund for Your Goals",
    excerpt:
      "Choosing the perfect mutual fund scheme to match your goals is like finding the right piece of a puzzle. A simple framework to help you decide.",
    category: "Mutual Funds",
    date: "Jun 25, 2024",
    read: "5 min read",
    image: IMG.piggy,
  },
  {
    id: 4,
    title: "Term Insurance Explained: What Every First-Time Buyer Should Know",
    excerpt:
      "From sum assured to claim settlement ratio, here is a jargon-free breakdown of how to pick a term plan with confidence.",
    category: "Insurance",
    date: "Jun 4, 2024",
    read: "5 min read",
    image: IMG.desk2,
  },
  {
    id: 5,
    title: "Understanding Candlestick Charts: A Beginner's Walkthrough",
    excerpt:
      "Candlestick patterns can look intimidating at first. This guide breaks down the basics so you can read the market with more clarity.",
    category: "Investing",
    date: "May 15, 2024",
    read: "7 min read",
    image: IMG.candle,
  },
  {
    id: 6,
    title: "Smart Saving Habits: Build Your Emergency Fund in 6 Steps",
    excerpt:
      "An emergency fund is the foundation of financial security. Follow these six practical steps to build yours without stress.",
    category: "Personal Finance",
    date: "Apr 29, 2024",
    read: "4 min read",
    image: IMG.piggy2,
  },
];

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
