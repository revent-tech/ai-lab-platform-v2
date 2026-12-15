import { APP_URL, FOUNDER_CALL_URL, agents, type IconName } from "../data";
import { Icon } from "./Icon";

const activity = [
  { art: 0, name: "Growth Officer", text: "Drafted this week’s calendar", time: "2m" },
  { art: 4, name: "Brand Radar", text: "Completed a 90-day plan", time: "14m" },
  { art: 1, name: "CEO Brain", text: "Posted the morning brief", time: "1h" },
  { art: 4, name: "Candidate Screener", text: "Ranked 12 applicants", time: "3h" },
  { art: 2, name: "Sales Officer", text: "Queued follow-ups", time: "Yesterday" },
];

export function Overview({ onStartTour }: { onStartTour: () => void }) {
  return (
    <>
      <section className="wrap block overview" id="overview">
        <div>
          <b className="tag">Revent AI Lab</b>
          <h2>
            Your team’s work
            <br />
            in one place.
          </h2>
          <p>
            Built for businesses across the GCC, Revent AI Lab brings Arabic and English AI agents
            together in one workspace, with one subscription.
          </p>
          <ul className="benefits">
            <li>Connect the tools your team already uses.</li>
            <li>Trace each recommendation to its source.</li>
            <li>Approve what gets published or paid for.</li>
          </ul>
          <button className="btn" onClick={onStartTour}>
            Try a sample task <Icon name="right" />
          </button>
        </div>
        <div className="screen">
          <div className="panel">
            <div className="address">
              <span>● ● ●</span> app.revent.store/app <span>Owner</span>
            </div>
            <div className="dash">
              <small>Northwind Trading</small>
              <h3>Good afternoon, Lina</h3>
              <div className="tiles">
                <div>
                  <small>Needs attention</small>
                  <strong>3 drafts to review</strong>
                  <small>Growth Officer</small>
                </div>
                <div>
                  <small>Agents installed</small>
                  <strong>8</strong>
                </div>
              </div>
              <strong>Agent activity</strong>
              {activity.map((a) => (
                <div className="activity" key={a.name}>
                  <img src={`/media/${a.art}.webp`} alt="" />
                  <div>
                    {a.name}
                    <small>{a.text}</small>
                  </div>
                  <small>{a.time}</small>
                </div>
              ))}
            </div>
          </div>
          <small>Sample workspace</small>
        </div>
      </section>
      <div className="metrics wrap">
        <div>
          14<small>AI agents</small>
        </div>
        <div>
          9<small>Departments</small>
        </div>
        <div>
          2<small>Languages</small>
        </div>
        <div>
          1<small>Workspace</small>
        </div>
      </div>
    </>
  );
}

export function Tour() {
  return (
    <section id="tour" className="wrap block">
      <b className="tag">Product tour · 2 min 26 sec</b>
      <h2>Inside the workspace.</h2>
      <video
        controls
        playsInline
        preload="none"
        aria-label="Narrated Revent AI Lab product tour"
        poster="/media/revent-ai-lab-intro-poster.jpg"
        src="/media/revent-ai-lab-intro.mp4"
      >
        Your browser cannot play the tour.
      </video>
    </section>
  );
}

export function Language() {
  return (
    <section className="wrap block split">
      <div className="language">
        <div>
          <img src="/media/3.webp" width="58" alt="" />
          Customer Copilot
        </div>
        <p>When will my order arrive?</p>
        <p lang="ar" dir="rtl">
          سيصل طلبك غدًا قبل الساعة الخامسة مساءً.
        </p>
        <small>
          <Icon name="check" /> Draft ready for review
        </small>
      </div>
      <div>
        <b className="tag">Built for the GCC</b>
        <h2>
          Two languages.
          <br />
          One workspace.
        </h2>
        <p>
          Draft a response in Arabic, review a proposal in English, or switch the whole workspace to
          a right-to-left layout. Your team can work in the language each customer prefers.
        </p>
        <a className="textlink" href={`${APP_URL}/explore`}>
          Explore the marketplace <Icon name="right" />
        </a>
      </div>
    </section>
  );
}

const trustCards: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "sales",
    title: "Numbers you can check",
    text: "See the data behind each figure alongside the result.",
  },
  {
    icon: "check",
    title: "Human approval",
    text: "Your team approves publishing and spending before an agent acts.",
  },
  {
    icon: "exec",
    title: "Workspace privacy",
    text: "Each workspace is encrypted. Your business data stays separate from other customers’ data.",
  },
  {
    icon: "support",
    title: "Designed for the GCC",
    text: "Work in Arabic and plan campaigns around Ramadan with a calendar that understands the region.",
  },
  {
    icon: "hr",
    title: "Limited access",
    text: "Grant permissions separately for each job. Access stays read-only unless the agent needs to send something.",
  },
  {
    icon: "search",
    title: "Sources in every report",
    text: "Follow citations from a plan, draft or analysis back to the original material.",
  },
];

export function Trust() {
  return (
    <section className="trust">
      <div className="wrap block">
        <b className="tag">Trust and security</b>
        <h2>
          Check the work.
          <br />
          Keep control.
        </h2>
        <div className="grid">
          {trustCards.map((c) => (
            <article key={c.title}>
              <Icon name={c.icon} />
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
        <a className="textlink" href={`${APP_URL}/security`}>
          How Revent protects your data <Icon name="up" />
        </a>
      </div>
    </section>
  );
}

const tools: ({ label: string; logo: string } | { label: string; icon: IconName })[] = [
  { label: "Slack", logo: "slack" },
  { label: "Gmail", logo: "gmail" },
  { label: "Google Search Console", logo: "google" },
  { label: "Google Analytics 4", logo: "google" },
  { label: "Google Drive & Sheets", logo: "drive" },
  { label: "Google Calendar", logo: "calendar" },
  { label: "Telegram", logo: "telegram" },
  { label: "Website embed", icon: "up" },
  { label: "Website chat", icon: "support" },
  { label: "LinkedIn", logo: "linkedin" },
  { label: "Meta", logo: "meta_facebook" },
  { label: "Instagram", logo: "meta_instagram" },
  { label: "X (Twitter)", logo: "x" },
  { label: "Google Ads", logo: "google_ads" },
  { label: "Meta Ads", logo: "meta_ads" },
  { label: "Supplier portal", icon: "hr" },
  { label: "Fireflies", icon: "pulse" },
];

export function Integrations() {
  return (
    <section className="wrap block" id="integrations">
      <b className="tag">Integrations</b>
      <h2>Bring the tools you use.</h2>
      <p>
        Each listing shows which connections the agent supports. Choose what to share before you
        install it.
      </p>
      <div className="tools">
        {tools.map((t) => (
          <span key={t.label}>
            {"logo" in t ? (
              <img alt="" src={`/media/tools/${t.logo}.svg`} />
            ) : (
              <Icon name={t.icon} />
            )}
            {t.label}
          </span>
        ))}
      </div>
      <a className="textlink" href="#agents">
        Find an agent <Icon name="right" />
      </a>
    </section>
  );
}

export function Brief() {
  return (
    <section className="wrap brief" id="brief">
      <div>
        <b className="tag">Share with your team</b>
        <h3>Revent AI Lab in one page</h3>
        <p>Get an overview of the agents and the work they do.</p>
      </div>
      <div className="buttons">
        <a
          className="btn light"
          download="Revent-EN.pdf"
          href="/media/revent-ai-lab-one-pager-en.pdf"
        >
          English PDF ↓
        </a>
        <a
          className="btn light"
          download="Revent-AR.pdf"
          href="/media/revent-ai-lab-one-pager-ar.pdf"
          lang="ar"
        >
          العربية PDF ↓
        </a>
      </div>
    </section>
  );
}

const releases = [
  {
    week: "2026-W46",
    date: "Nov 25, 2026",
    title: "Supplier outreach and customer replies",
    text: "Procurement emails now greet vendors by name. Customer Desk adds a reply queue and a morning digest, with tighter access controls for CEO Brain.",
  },
  {
    week: "2026-W45",
    date: "Nov 16, 2026",
    title: "Cap Table Officer joins the marketplace",
    text: "GCC startups can track ownership for free. Procurement teams can export quotes, and SEO War Room now lets you explore coverage in detail.",
  },
  {
    week: "2026-W44",
    date: "Nov 5, 2026",
    title: "Clearer AI status and bilingual proposals",
    text: "See why AI activity paused and review updated English and Arabic proposal layouts in Sales Officer.",
  },
  {
    week: "2026-W43",
    date: "Oct 28, 2026",
    title: "Yearly billing and scheduled briefs",
    text: "Choose annual billing, schedule Business Pulse reports with calendar sync, and explore search coverage in SEO War Room.",
  },
];

export function Updates() {
  return (
    <section id="updates" className="wrap block">
      <b className="tag">Changelog</b>
      <h2>Product updates.</h2>
      {releases.map((r) => (
        <a className="release" key={r.week} href={`${APP_URL}/changelog#${r.week}`}>
          <time>{r.date}</time>
          <div>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
          </div>
          <Icon name="up" />
        </a>
      ))}
      <a className="textlink" href={`${APP_URL}/changelog`}>
        View all updates <Icon name="right" />
      </a>
    </section>
  );
}

export function Founders() {
  return (
    <section className="founders">
      <div className="wrap">
        <div>
          <b className="tag">Meet Revent</b>
          <h2>Talk to a founder.</h2>
          <p>
            Bring the task that costs your team the most time. Spend 30 minutes exploring how an
            agent could help.
          </p>
          <a className="btn" href={FOUNDER_CALL_URL}>
            Book 30 minutes <Icon name="up" />
          </a>
        </div>
        <div className="people">
          <div>
            <img src="/media/dhananjay.jpg" alt="" />
            Dhananjay Choubey
            <small>Co-founder, Revent</small>
          </div>
          <div>
            <img src="/media/baldeep.jpg" alt="" />
            Baldeep Singh
            <small>Co-founder, Revent</small>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="wrap block" id="faq">
      <h2>Common questions</h2>
      <details>
        <summary>What can I connect?</summary>
        <p>
          You can connect Google Workspace and select the sources an agent needs, such as Gmail,
          Sheets, Analytics or Search Console. Access depends on the agent you choose.
        </p>
      </details>
      <details>
        <summary>Who approves the work?</summary>
        <p>
          Your team does. Agents prepare drafts and recommendations. A person must approve
          publishing and spending.
        </p>
      </details>
      <details>
        <summary>How do I control access to my data?</summary>
        <p>
          Choose which accounts and sources to share. You can revoke access from your Google
          account. Read more about <a href={`${APP_URL}/security`}>Revent’s data controls</a>.
        </p>
      </details>
      <details>
        <summary>Which agents are free?</summary>
        <p>
          SEO War Room and Cap Table Officer are free. Compare the current{" "}
          <a href={`${APP_URL}/pricing`}>plans and pricing</a> to see which other agents are
          included.
        </p>
      </details>
      <details>
        <summary>Can I discuss my workflow with someone?</summary>
        <p>
          Yes. <a href={FOUNDER_CALL_URL}>Book 30 minutes with a founder</a> to walk through a task
          your team handles regularly.
        </p>
      </details>
    </section>
  );
}

export function End() {
  return (
    <section className="end">
      <img src="/media/1.webp" alt="" />
      <img src="/media/0.webp" alt="" />
      <h2>Put your first agent to work.</h2>
      <div className="buttons">
        <a className="btn" href={`${APP_URL}/signup`}>
          Get started <Icon name="right" />
        </a>
        <a className="btn light" href={FOUNDER_CALL_URL}>
          Talk to a founder
        </a>
      </div>
    </section>
  );
}

const guides = [...agents].sort((a, b) => a.name.localeCompare(b.name));

const footerLinks = [
  ["Pricing", "pricing"],
  ["Changelog", "changelog"],
  ["Security", "security"],
  ["Privacy", "privacy"],
  ["Terms", "terms"],
  ["Custom agents", "custom-agents"],
  ["Request access", "request-access"],
  ["Partners", "partners"],
];

export function Directory() {
  return (
    <div className="wrap directory">
      <h3>Agent guides</h3>
      <div>
        {guides.map((a) => (
          <a key={a.slug} href={`${APP_URL}/agents/${a.slug}`}>
            {a.name}
          </a>
        ))}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="wrap">
      <a className="logo" href="#top">
        <img src="/media/revent-lab-logo.svg" alt="Revent Lab" />
      </a>
      {footerLinks.map(([label, path]) => (
        <a key={path} href={`${APP_URL}/${path}`}>
          {label}
        </a>
      ))}
      <small>© 2026 Revent AI Lab</small>
    </footer>
  );
}
