import { projects } from "@/data/projects";
import { site, maps } from "@/data/site";
import type { Project } from "@/types/project";

export interface BotLink {
  label: string;
  href: string;
}
export interface BotReply {
  text: string;
  links?: BotLink[];
  action?: "enquiry" | "whatsapp";
}

export const quickQuestions = [
  "Our projects",
  "Book a site visit",
  "Loan help",
  "Documents needed",
  "Contact details",
];

const normalize = (s: string) =>
  ` ${s.toLowerCase().replace(/[^a-z0-9/\s]/g, " ").replace(/\s+/g, " ").trim()} `;
const has = (text: string, phrase: string) => text.includes(` ${phrase} `);

const statusWord = { ongoing: "ongoing", upcoming: "upcoming", completed: "completed" } as const;

function listProjects(status?: Project["status"]): BotReply {
  const list = status ? projects.filter((p) => p.status === status) : projects;
  if (list.length === 0) {
    return { text: "There are no projects in this category right now.", links: [{ label: "All projects", href: "/projects" }] };
  }
  const lines = list.map((p) => `• ${p.shortName}: ${p.location} (${statusWord[p.status]})`).join("\n");
  const title = status ? `Our ${statusWord[status]} projects:` : "Our projects:";
  return {
    text: `${title}\n${lines}\n\nAsk me about any of them by name.`,
    links: [{ label: "See all projects", href: "/projects" }],
  };
}

function aliasesFor(p: Project): string[] {
  const n = p.slug.match(/nagar-(\d+)/)?.[1];
  const a = [p.shortName.toLowerCase()];
  if (n) a.push(`nagar ${n}`, `nagar${n}`, `m ${n}`, `m${n}`, `project ${n}`, `mahalaxmi nagar ${n}`);
  return a;
}

function findProject(t: string): Project | undefined {
  return projects.find((p) => {
    const n = p.slug.match(/nagar-(\d+)/)?.[1];
    return aliasesFor(p).some((a) => has(t, a)) || (n && t.trim() === n);
  });
}

function projectReply(p: Project): BotReply {
  const article = p.status === "completed" ? "a completed" : p.status === "upcoming" ? "an upcoming" : "an ongoing";
  const bits = [`${p.name} is ${article} project at ${p.location}.`];
  if (p.totalPlots) bits.push(`It has ${p.totalPlots} plots.`);
  if (p.plotSize) bits.push(`Plot sizes: ${p.plotSize}.`);
  if (p.highlights?.length) bits.push(`Highlights: ${p.highlights.slice(0, 3).join("; ")}.`);
  if (p.reraNo) bits.push(`MahaRERA: ${p.reraNo}.`);
  bits.push("For prices and availability, please book a free site visit or call us.");
  return {
    text: bits.join(" "),
    links: [{ label: `View ${p.shortName}`, href: `/projects/${p.slug}` }],
    action: "enquiry",
  };
}

interface Intent {
  keys: string[];
  reply: () => BotReply;
}

const intents: Intent[] = [
  {
    keys: ["price", "prices", "cost", "rate", "rates", "budget", "how much", "per sq ft", "sqft", "pricing", "cheap", "affordable"],
    reply: () => ({
      text: "Plot prices depend on the project, location and plot size, and they change with availability, so I can't quote a price here. Call us or book a free site visit and we'll share the exact rate with a full cost breakdown.",
      action: "enquiry",
    }),
  },
  {
    keys: ["site visit", "visit", "see the plot", "book a visit", "appointment", "schedule", "come and see", "book"],
    reply: () => ({
      text: "Site visits are free. Share your name and mobile number and we'll arrange a visit at a time that suits you.",
      action: "enquiry",
    }),
  },
  {
    keys: ["loan", "loans", "bank", "finance", "emi", "home loan", "plot loan", "funding", "financing"],
    reply: () => ({
      text: "Bank finance is available for our projects. Mahalaxmi Infra states that 75% to 80% finance is available from nationalized banks, subject to bank approval and your eligibility. We can guide you through the loan process.",
      links: [{ label: "Read: Plot loan vs home loan", href: "/blogs" }],
      action: "enquiry",
    }),
  },
  {
    keys: ["document", "documents", "papers", "paperwork", "title", "clear title", "legal", "7/12", "registry", "sale deed", "agreement"],
    reply: () => ({
      text: "We deal in clear-title plots and help with the paperwork. The usual documents to check are the layout sanction, the 7/12 extract or property card, the MahaRERA registration and the title documents. Our team will explain each one, and legal guidance is available.",
      links: [{ label: "Buyer guides", href: "/blogs" }],
      action: "enquiry",
    }),
  },
  {
    keys: ["rera", "maharera", "registration number", "registered"],
    reply: () => {
      const list = projects.filter((p) => p.reraNo).map((p) => `• ${p.shortName}: ${p.reraNo}`).join("\n");
      const agent = /0000000/.test(site.reraAgentNo) ? "" : `\nOur MahaRERA agent number: ${site.reraAgentNo}.`;
      return {
        text: `Project registration numbers:\n${list}${agent}\n\nPlease also verify them on the MahaRERA website.`,
        links: [{ label: "See projects", href: "/projects" }],
      };
    },
  },
  {
    keys: ["nmrda", "nit", "sanctioned", "sanction", "approved", "approval", "authority"],
    reply: () => ({
      text: "The developer describes our layouts as NMRDA sanctioned. Please ask us for the sanction details of the exact project you like, and verify its registration on the MahaRERA website.",
      action: "enquiry",
    }),
  },
  {
    keys: ["plot size", "plot sizes", "size", "sizes", "sq ft", "square feet", "area", "dimension", "how big"],
    reply: () => {
      const sized = projects.filter((p) => p.plotSize).map((p) => `• ${p.shortName}: ${p.plotSize}`).join("\n");
      return {
        text: `Plot sizes vary by layout.${sized ? `\n${sized}\n` : " "}For other projects, each plot's area is listed in the layout plan on its project page, or ask us.`,
        links: [{ label: "See projects", href: "/projects" }],
      };
    },
  },
  {
    keys: ["amenities", "amenity", "facilities", "clubhouse", "club house", "swimming", "pool", "gym", "garden", "park", "sports", "playground"],
    reply: () => ({
      text: "Amenities depend on the project. They include landscaped gardens, kids' play areas, sports courts and, in some projects, a clubhouse with a pool and gym. Open a project page for its exact list.",
      links: [{ label: "All amenities", href: "/amenities" }],
    }),
  },
  { keys: ["ongoing", "running", "available now", "current projects"], reply: () => listProjects("ongoing") },
  { keys: ["upcoming", "new launch", "launch", "coming soon", "new project", "new projects"], reply: () => listProjects("upcoming") },
  {
    keys: ["projects", "project list", "all projects", "which projects", "what projects", "available plots", "plots available", "layouts", "project", "plots"],
    reply: () => listProjects(),
  },
  {
    keys: ["address", "office", "directions", "map", "find you", "where are you"],
    reply: () => ({
      text: `Our office: ${site.address}`,
      links: [
        { label: "Get directions", href: maps.directions },
        { label: "Contact page and map", href: "/contact" },
      ],
    }),
  },
  {
    keys: ["contact", "phone", "call", "number", "mobile", "whatsapp", "talk", "speak", "reach", "email", "mail"],
    reply: () => ({
      text: `You can call us on ${site.phone}, message us on WhatsApp, or write to ${site.email}.`,
      links: [{ label: "Contact page", href: "/contact" }],
      action: "whatsapp",
    }),
  },
  {
    keys: ["hours", "timing", "timings", "open", "closing", "working hours"],
    reply: () => ({
      text: "I don't have our office timings. Please message us on WhatsApp or call, and we'll confirm a convenient time.",
      action: "whatsapp",
    }),
  },
  {
    keys: ["who are you", "developer", "mahalaxmi infra", "company", "about", "since", "experience", "builder"],
    reply: () => ({
      text: "We are an authorized channel partner of Mahalaxmi Infra, a Nagpur developer of sanctioned plotted layouts since 2010. The developer's official site is mahalaxmiinfra.in.",
      links: [{ label: "Official site", href: "https://mahalaxmiinfra.in" }],
    }),
  },
  { keys: ["blog", "blogs", "guide", "guides", "article", "articles"], reply: () => ({ text: "Our Blogs page has guides on documents, NMRDA and RERA, locations and loans.", links: [{ label: "Open blogs", href: "/blogs" }] }) },
  { keys: ["event", "events"], reply: () => ({ text: "You can see photos from our events on the Events page.", links: [{ label: "Open events", href: "/events" }] }) },
  { keys: ["testimonial", "testimonials", "review", "reviews", "customers"], reply: () => ({ text: "Watch what our customers say on the Testimonials page.", links: [{ label: "Open testimonials", href: "/testimonials" }] }) },
  { keys: ["agent", "human", "person", "representative", "executive", "someone"], reply: () => ({ text: "Sure. You can chat with our team directly on WhatsApp.", action: "whatsapp" }) },
  { keys: ["thanks", "thank you", "thankyou"], reply: () => ({ text: "You're welcome! Let me know if you'd like anything else." }) },
  {
    keys: ["hi", "hii", "hello", "hey", "namaste", "good morning", "good afternoon", "good evening"],
    reply: () => ({ text: "Hello! Ask me about our projects, plot sizes, loans, documents, site visits or contact details." }),
  },
];

const fallback: BotReply = {
  text: "I can only answer specific questions about our projects, plot sizes, loans, documents, site visits and contact details. For anything else, please talk to our team directly.",
  action: "whatsapp",
};

export function answer(question: string): BotReply {
  const t = normalize(question);
  const project = findProject(t);
  if (project) return projectReply(project);

  let best: Intent | null = null;
  let bestScore = 0;
  for (const intent of intents) {
    let score = 0;
    for (const k of intent.keys) if (has(t, k)) score += k.split(" ").length + 1;
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }
  return best && bestScore >= 2 ? best.reply() : fallback;
}