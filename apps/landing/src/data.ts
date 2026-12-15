export const APP_URL = "https://ailab.revent.store";
export const FOUNDER_CALL_URL = "https://calendly.com/dhananjay_revent/30-min-with-dhananjay";

/** Brand colours behind each artwork; cards tint them per theme. */
export const tones = [
  "var(--color-brand-purple)",
  "var(--color-brand-teal)",
  "var(--color-accent-amber)",
  "var(--color-brand-blue)",
  "var(--color-accent-magenta)",
  "var(--color-accent-green)",
  "var(--color-accent-sky)",
];

export type IconName =
  | "grid"
  | "pages"
  | "shield"
  | "history"
  | "right"
  | "left"
  | "up"
  | "next"
  | "down"
  | "close"
  | "play"
  | "pause"
  | "check"
  | "growth"
  | "sales"
  | "hr"
  | "exec"
  | "support"
  | "search"
  | "pulse"
  | "sun"
  | "moon"
  | "monitor";

export type Agent = {
  name: string;
  department: string;
  /** Index of the artwork (`/media/<n>.webp`) and of the tone. */
  art: number;
  icon: IconName;
  summary: string;
  description: string;
  slug: string;
};

const agent = (
  name: string,
  department: string,
  art: number,
  icon: IconName,
  summary: string,
  description: string,
  slug = name.toLowerCase().replaceAll(" ", "-"),
): Agent => ({ name, department, art, icon, summary, description, slug });

export const agents: Agent[] = [
  agent(
    "Growth Officer",
    "Marketing",
    0,
    "growth",
    "Plan campaigns and draft on-brand posts.",
    "Your always-on fractional CMO for GCC SMEs: a living brand kit, a MENA-aware content calendar, on-brand posts, ads and emails in English and Arabic, and an honest weekly read on your Analytics + Search Console.",
  ),
  agent(
    "Sales Officer",
    "Sales",
    2,
    "sales",
    "Qualify leads and draft sales proposals.",
    "Qualify leads, move deals through a visible pipeline, and draft bilingual proposals grounded in your sales playbook, with manager approval gates on yellow and red deals.",
  ),
  agent(
    "Candidate Screener",
    "HR and hiring",
    4,
    "hr",
    "Rank candidates against a job description.",
    "Screen a stack of resumes against a job description in minutes. Scores every candidate with clear evidence and gives you a ranked shortlist you can re-rank instantly.",
    "candidate-screen",
  ),
  agent(
    "Business Pulse",
    "Analytics",
    5,
    "pulse",
    "Turn spreadsheets into a clear action plan.",
    "Connect up to 5 Google Sheets and get a tabbed dashboard with deep insights, what's working / what's not, and a clear 30/60/90 action plan.",
  ),
  agent(
    "SEO War Room",
    "Analytics",
    6,
    "search",
    "Find search opportunities and content gaps.",
    "Your SEO co-pilot on real Search Console + GA4 data. Ranked quick wins, drafted title and meta fixes, content decay alerts, and a weekly action plan. Free.",
  ),
  agent(
    "Customer Copilot",
    "Operations",
    3,
    "support",
    "Draft replies from your support policies.",
    "Turn customer messages into clear tickets and draft replies in Arabic or English from your own FAQs and policies, for your team to review.",
  ),
  agent(
    "CEO Brain",
    "Leadership",
    1,
    "exec",
    "Start each day with a focused brief.",
    "Your company's memory, briefed every morning. Connect your work accounts for a daily focus brief, a capture inbox, and a brain you can ask anything.",
  ),
  agent(
    "Business Dashboard",
    "Analytics",
    3,
    "sales",
    "Review search and traffic in one place.",
    "See Search Console and Analytics in one place for your workspace. Choose which properties to include, then review search, traffic, and activity daily.",
  ),
  agent(
    "Offer Letter Generator",
    "HR and hiring",
    1,
    "hr",
    "Prepare a branded offer letter.",
    "PDF offer letters from a 3-step wizard. Workspace-branded templates, dual signature block, click-to-edit preview before download.",
    "offer-letter",
  ),
  agent(
    "Contract Sentinel",
    "Operations",
    2,
    "search",
    "Check agreements against your standards.",
    "First-pass contract review, compliance coverage against your standards, and standard agreement drafting. Assistive only, never a substitute for counsel.",
  ),
  agent(
    "Procurement Officer",
    "Operations",
    6,
    "pulse",
    "Compare quotes and prepare purchase orders.",
    "Turn purchase needs into vendor quotes and purchase orders, with spend visibility, contracts, approvals, and supplier outreach in one desk.",
  ),
  agent(
    "Cap Table Officer",
    "Finance",
    5,
    "sales",
    "See ownership and model a funding round.",
    "Your cap table, done properly and free: import your Pulley export or our Excel template, reconcile every total, see who owns what, model a round with your SAFEs and notes, and ask in English or Arabic.",
  ),
  agent(
    "Brand Radar",
    "Brand",
    4,
    "growth",
    "See how your brand appears online.",
    "A thorough public-signal audit of your company: how the world sees you across LinkedIn, news, reviews, and search. CEO-grade report with citations and a 30/60/90 action plan.",
  ),
  agent(
    "Signature Generator",
    "Design",
    0,
    "exec",
    "Create consistent email signatures.",
    "Branded email signatures from a form. Workspace logo, colour, and badges baked in; copy-paste install into any email client.",
  ),
];

export const featuredAgents = agents.slice(0, 7);

export const departments = [
  "All agents",
  "Leadership",
  "Analytics",
  "Marketing",
  "Sales",
  "HR and hiring",
  "Operations",
  "Finance",
  "Brand",
  "Design",
];

export const steps = [
  {
    title: "Open your workspace",
    copy: "Create a team account and choose Arabic or English. Your subscription covers one shared workspace.",
  },
  {
    title: "Connect your tools",
    copy: "Review each Google permission before granting access. Here we’ll connect site traffic and search data.",
  },
  {
    title: "Install an agent",
    copy: "Check the connectors in the marketplace, then install Growth Officer and describe your campaign.",
  },
  {
    title: "Review and approve",
    copy: "Check the sources and copy before approving a draft. This demo never publishes or spends money.",
  },
];
