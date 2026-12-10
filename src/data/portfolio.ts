export type RoleMode = "editor" | "smm";

export type VideoCategory = "All" | "Short-form" | "Long-form";

export interface VideoProject {
  id: string;
  title: string;
  client?: string;
  category: Exclude<VideoCategory, "All">;
  aspectRatio: "9:16" | "16:9";
  duration?: string;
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
  whatsappUrl: string;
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
  "Long-form",
];

/**
 * VIDEO PORTFOLIO ITEMS
 * To add your real work:
 * 1. Drop thumbnail images into /public/assets/thumbnails/ and videos into /public/assets/videos/
 * 2. Set thumbnailUrl, previewVideoUrl, and videoUrl (local path or YouTube/Vimeo/MP4 URL)
 * 3. Remove `isPlaceholder: true` and optionally add `client: "Client Name"`
 */
export const VIDEO_PROJECTS: VideoProject[] = [
  // Short-form (8)
  {
    id: "short-form-01",
    title: "Short-form Edit 01",
    category: "Short-form",
    aspectRatio: "9:16",
    videoUrl: "https://youtube.com/shorts/BwqIv3uJuXE",
  },
  {
    id: "short-form-02",
    title: "Short-form Edit 02",
    category: "Short-form",
    aspectRatio: "9:16",
    videoUrl: "https://youtube.com/shorts/qR8k_lr6kmY",
  },
  {
    id: "short-form-03",
    title: "Short-form Edit 03",
    category: "Short-form",
    aspectRatio: "9:16",
    videoUrl: "https://youtube.com/shorts/tTLv9AkSO4o",
  },
  {
    id: "short-form-04",
    title: "Short-form Edit 04",
    category: "Short-form",
    aspectRatio: "9:16",
    videoUrl: "https://youtube.com/shorts/7wCIEd__xHg",
  },
  {
    id: "short-form-05",
    title: "Short-form Edit 05",
    category: "Short-form",
    aspectRatio: "9:16",
    videoUrl: "https://youtube.com/shorts/W1dLQLkFHbc",
  },
  {
    id: "short-form-06",
    title: "Short-form Edit 06",
    category: "Short-form",
    aspectRatio: "9:16",
    videoUrl: "https://youtube.com/shorts/7nLY8TGmz80",
  },
  {
    id: "short-form-07",
    title: "Short-form Edit 07",
    category: "Short-form",
    aspectRatio: "9:16",
    videoUrl: "https://youtube.com/shorts/Q8IkXxO6Qys",
  },
  {
    id: "short-form-08",
    title: "Short-form Edit 08",
    category: "Short-form",
    aspectRatio: "9:16",
    videoUrl: "https://youtube.com/shorts/FDOta0MT9PI",
  },
  // Long-form (4)
  {
    id: "long-form-01",
    title: "Long-form Edit 01",
    category: "Long-form",
    aspectRatio: "16:9",
    videoUrl: "https://youtu.be/-DwayByUUGU",
  },
  {
    id: "long-form-02",
    title: "Long-form Edit 02",
    category: "Long-form",
    aspectRatio: "16:9",
    videoUrl: "https://youtu.be/4lY2oOxoZNM",
  },
  {
    id: "long-form-03",
    title: "Long-form Edit 03",
    category: "Long-form",
    aspectRatio: "16:9",
    videoUrl: "https://youtu.be/qCZFpe-elAk",
  },
  {
    id: "long-form-04",
    title: "Long-form Edit 04",
    category: "Long-form",
    aspectRatio: "9:16",
    videoUrl: "https://youtube.com/shorts/WiUSvFKaIos",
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
  portraitUrl: "/assets/portrait/tejas.jpg",
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "kritik-malhotra",
    name: "Kritik Malhotra",
    roleOrBrand: "Agency Owner",
    quote:
      "Most of the videos Tejas edited for me were approved in the first go without any major changes. I liked his work enough to even offer him a full-time role.",
  },
  {
    id: "adityaxsoon",
    name: "Adityaxsoon",
    roleOrBrand: "Content Creator · 200K+ Followers",
    quote: "Too good!",
  },
  {
    id: "naved-khan",
    name: "Naved Khan",
    roleOrBrand: "Celebrity & YouTube Creator · 5K+ Subscribers",
    quote:
      "Bohot achi lagi, Tejas! I'm always impressed by your work. Hats off to your dedication, brother.",
  },
  {
    id: "huzaiffa",
    name: "Huzaiffa",
    roleOrBrand: "International Marketing Agency Owner",
    quote: "You're doing great, man. Your design sense is crazy. Really liking the work!",
  },
  {
    id: "sagar",
    name: "Sagar",
    roleOrBrand: "Founder, @ig.kaiio",
    quote:
      "Crazy work, bro! Your experience helped me a lot with my page. The growth has been insane, and we even managed to land some really cool brand deals.",
  },
];

/**
 * CONTACT & SOCIAL LINKS
 * Replace placeholders below with your actual email, social URLs, and booking calendar link.
 */
export const CONTACT_INFO: ContactInfo = {
  email: "work.tejasrathi@gmail.com",
  emailIsPlaceholder: false,
  instagramUrl: "https://www.instagram.com/bytejasrathi",
  instagramHandle: "@bytejasrathi",
  whatsappUrl:
    "https://wa.me/919422185307?text=Hey%20Tejas%21%20I%20came%20across%20your%20portfolio%20and%20would%20love%20to%20discuss%20a%20project%20with%20you.",
  bookingUrl:
    "https://superprofile.bio/bookings/nobitaafx?sessionId=6b15a2632942fc0008701d11",
  linksArePlaceholders: false,
};
