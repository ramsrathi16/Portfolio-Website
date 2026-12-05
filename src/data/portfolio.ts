export type RoleMode = "editor" | "smm";

export type VideoCategory =
  | "All"
  | "Short-form"
  | "Talking-head"
  | "Motion graphics"
  | "Cinematic"
  | "Long-form YouTube"
  | "Commercial";

export interface VideoProject {
  id: string;
  title: string;
  client?: string;
  category: Exclude<VideoCategory, "All">;
  aspectRatio: "9:16" | "16:9";
  duration: string;
  thumbnailUrl?: string;
  previewVideoUrl?: string;
  videoUrl?: string;
  isPlaceholder?: boolean;
}

export interface CaseStudyMetric {
  id: string;
  label: string;
  valueDisplay: string;
  countTo?: number;
  prefix?: string;
  suffix?: string;
  detail: string;
}

export interface MediaPlaceholderSlot {
  id: string;
  label: string;
  format: string;
  imageUrl?: string;
}

export interface CaseStudy {
  id: string;
  brandName: string;
  handle: string;
  platform: string;
  timeframe: string;
  statusNote?: string;
  intro: string;
  objective: string;
  strategy: string[];
  execution: string[];
  resultsSummary: string;
  metrics: CaseStudyMetric[];
  analyticsScreenshots: MediaPlaceholderSlot[];
  creatives: MediaPlaceholderSlot[];
}

export interface ServiceItem {
  number: string;
  title: string;
  focus: string;
}

export interface Testimonial {
  id: string;
  name: string;
  roleOrBrand: string;
  quote: string;
  avatarUrl?: string;
}

export interface ContactInfo {
  email: string;
  emailIsPlaceholder?: boolean;
  instagramUrl: string;
  instagramHandle: string;
  linkedinUrl: string;
  bookingUrl: string;
  linksArePlaceholders?: boolean;
}

export const SITE_META = {
  name: "Tejas Rathi",
  title: "Tejas Rathi — Video Editor & Social Media Manager",
  description:
    "Personal portfolio of Tejas Rathi. Video Editor with 2+ years of experience and Social Media Manager with 1 year of experience crafting high-retention stories backed by strategy.",
  availabilityText: "AVAILABLE FOR WORK",
  videoExperience: "2+ years",
  smmExperience: "1 year",
};

export const HERO_CONTENT = {
  headlineTop: "Creating content.",
  headlineEmphasis: "Building",
  headlineEnd: "attention",
  supportingLine: "Video Editor & Social Media Manager",
  primaryCta: "Let's work together",
  secondaryCta: "Explore my work",
};

export const VIDEO_CATEGORIES: VideoCategory[] = [
  "All",
  "Short-form",
  "Talking-head",
  "Motion graphics",
  "Cinematic",
  "Long-form YouTube",
  "Commercial",
];

/**
 * VIDEO PORTFOLIO ITEMS
 * To add your real work:
 * 1. Drop thumbnail images into /public/assets/thumbnails/ and videos into /public/assets/videos/
 * 2. Set thumbnailUrl, previewVideoUrl, and videoUrl (local path or YouTube/Vimeo/MP4 URL)
 * 3. Remove `isPlaceholder: true` and optionally add `client: "Client Name"`
 */
export const VIDEO_PROJECTS: VideoProject[] = [
  {
    id: "short-form-01",
    title: "High-Retention Hook Cut",
    category: "Short-form",
    aspectRatio: "9:16",
    duration: "0:38",
    isPlaceholder: true,
  },
  {
    id: "talking-head-01",
    title: "Creator Authority Reel",
    category: "Talking-head",
    aspectRatio: "9:16",
    duration: "0:54",
    isPlaceholder: true,
  },
  {
    id: "motion-gfx-01",
    title: "Kinetic Typography Sequence",
    category: "Motion graphics",
    aspectRatio: "9:16",
    duration: "0:29",
    isPlaceholder: true,
  },
  {
    id: "short-form-02",
    title: "Paced Story Format",
    category: "Short-form",
    aspectRatio: "9:16",
    duration: "0:46",
    isPlaceholder: true,
  },
  {
    id: "long-form-yt-01",
    title: "Deep-Dive YouTube Narrative",
    category: "Long-form YouTube",
    aspectRatio: "16:9",
    duration: "14:20",
    isPlaceholder: true,
  },
  {
    id: "cinematic-01",
    title: "Visual Rhythm & Sound Design",
    category: "Cinematic",
    aspectRatio: "16:9",
    duration: "02:15",
    isPlaceholder: true,
  },
  {
    id: "commercial-01",
    title: "Brand Launch Edit",
    category: "Commercial",
    aspectRatio: "16:9",
    duration: "01:05",
    isPlaceholder: true,
  },
  {
    id: "talking-head-02",
    title: "Podcast Micro-Story",
    category: "Talking-head",
    aspectRatio: "16:9",
    duration: "08:40",
    isPlaceholder: true,
  },
];

/**
 * SOCIAL MEDIA CASE STUDIES
 * Add additional brands by appending a CaseStudy object to this array.
 * Replace placeholder screenshots in /public/assets/analytics/ and /public/assets/creatives/.
 */
export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "kaiio",
    brandName: "Kaiio",
    handle: "@kaiio",
    platform: "Instagram",
    timeframe: "Under 1 Month",
    intro:
      "End-to-end Instagram growth and content management for Kaiio, pairing sharp short-form creative direction with repeatable organic distribution.",
    objective:
      "Establish rapid organic reach, convert cold reel viewers into engaged followers, and position the page for early brand collaborations.",
    strategy: [
      "Hook-first short-form reels engineered for high completion and share rates",
      "Consistent visual pacing and editorial tone across feeds and reels",
      "Trend-timely publishing cadence calibrated around early retention signals",
    ],
    execution: [
      "Full content calendar planning, scripting direction, and edit supervision",
      "Iterative packaging adjustments across hooks, captions, and cover frames",
      "Outreach and coordination for initial creator-brand barter partnerships",
    ],
    resultsSummary:
      "Surpassed 10M+ organic views, added 700+ followers, and closed 3 barter brand collaborations in under one month.",
    metrics: [
      {
        id: "views",
        label: "Content Views",
        valueDisplay: "10M+",
        countTo: 10,
        suffix: "M+",
        detail: "Organic reel & content impressions",
      },
      {
        id: "followers",
        label: "Followers Gained",
        valueDisplay: "700+",
        countTo: 700,
        suffix: "+",
        detail: "Net organic audience growth",
      },
      {
        id: "collabs",
        label: "Brand Collaborations",
        valueDisplay: "3",
        countTo: 3,
        detail: "Barter brand partnerships secured",
      },
      {
        id: "timeline",
        label: "Timeframe",
        valueDisplay: "< 1 mo",
        detail: "Achieved in under one month",
      },
    ],
    analyticsScreenshots: [
      {
        id: "kaiio-insights-1",
        label: "Instagram Insights — Reach & Views Overview",
        format: "Add screenshot in /public/assets/analytics/",
      },
      {
        id: "kaiio-insights-2",
        label: "Audience Growth & Reel Retention Snapshot",
        format: "Add screenshot in /public/assets/analytics/",
      },
    ],
    creatives: [
      {
        id: "kaiio-creative-1",
        label: "Hero Reel Packaging",
        format: "9:16 Creative Slot",
      },
      {
        id: "kaiio-creative-2",
        label: "Barter Collaboration Post",
        format: "9:16 Creative Slot",
      },
      {
        id: "kaiio-creative-3",
        label: "Carousel / Feed Format",
        format: "4:5 Creative Slot",
      },
    ],
  },
];

export const SERVICES_BY_ROLE: Record<RoleMode, ServiceItem[]> = {
  editor: [
    {
      number: "01",
      title: "Short-form editing",
      focus: "Reels, Shorts, and TikToks built around hook velocity and watch-time.",
    },
    {
      number: "02",
      title: "Long-form editing",
      focus: "Structured YouTube storytelling with clean narrative pacing.",
    },
    {
      number: "03",
      title: "Motion graphics",
      focus: "Intentional typography, kinetic callouts, and branded visual systems.",
    },
    {
      number: "04",
      title: "Visual storytelling",
      focus: "Sound design, rhythm, and editorial framing that hold attention.",
    },
    {
      number: "05",
      title: "High-retention content",
      focus: "Cut patterns shaped around viewer psychology and drop-off control.",
    },
  ],
  smm: [
    {
      number: "01",
      title: "Social media management",
      focus: "Full-stack page stewardship from creative direction to publishing.",
    },
    {
      number: "02",
      title: "Content strategy",
      focus: "Format pillars designed for discoverability, saves, and shares.",
    },
    {
      number: "03",
      title: "Content planning",
      focus: "Structured editorial calendars aligned with brand momentum.",
    },
    {
      number: "04",
      title: "Brand growth",
      focus: "Turning passive reach into loyal communities and partnerships.",
    },
    {
      number: "05",
      title: "Performance analytics",
      focus: "Reading retention curves and reach metrics to sharpen every next post.",
    },
    {
      number: "06",
      title: "Campaign management",
      focus: "Coordinating launches, collaborations, and multi-format rollouts.",
    },
  ],
};

export const ABOUT_CONTENT = {
  heading: "Hey, I'm",
  headingEmphasis: "Tejas.",
  description:
    "A video editor and social media manager who understands both sides of content — how it looks and how it performs.",
  supporting:
    "From the first frame to the final strategy, I create content with purpose.",
  tags: [
    "2+ Years Video Editing",
    "1 Year Social Media Management",
    "Retention & Growth Strategy",
  ],
  portraitUrl: undefined as string | undefined, // Replace with "/assets/portrait/tejas.jpg"
};

/**
 * TESTIMONIALS (3–5 slots for the right-to-left marquee)
 * Replace each placeholder slot below with real client name, designation/brand, and quote.
 */
export const TESTIMONIALS: (Testimonial & { isPlaceholder?: boolean })[] = [
  {
    id: "testimonial-01",
    name: "Client Name 01",
    roleOrBrand: "Role / Brand (Placeholder)",
    quote:
      "Replace this slot with real client feedback on editing pacing, retention, or social growth.",
    isPlaceholder: true,
  },
  {
    id: "testimonial-02",
    name: "Client Name 02",
    roleOrBrand: "Role / Brand (Placeholder)",
    quote:
      "Replace this slot with verified feedback from a creator, founder, or brand collaboration.",
    isPlaceholder: true,
  },
  {
    id: "testimonial-03",
    name: "Client Name 03",
    roleOrBrand: "Role / Brand (Placeholder)",
    quote:
      "Replace this slot with a concise quote highlighting turnaround, storytelling, or results.",
    isPlaceholder: true,
  },
  {
    id: "testimonial-04",
    name: "Client Name 04",
    roleOrBrand: "Role / Brand (Placeholder)",
    quote:
      "Replace this slot with real client feedback in src/data/portfolio.ts before publishing.",
    isPlaceholder: true,
  },
];

/**
 * CONTACT & SOCIAL LINKS
 * Replace placeholders below with your actual email, social URLs, and booking calendar link.
 */
export const CONTACT_INFO: ContactInfo = {
  email: "hello@tejasrathi.example",
  emailIsPlaceholder: true,
  instagramUrl: "https://instagram.com",
  instagramHandle: "@tejasrathi (placeholder)",
  linkedinUrl: "https://linkedin.com",
  bookingUrl: "#contact",
  linksArePlaceholders: true,
};
