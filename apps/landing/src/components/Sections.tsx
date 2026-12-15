import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@repo/ui/components/accordion";
import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import type { ReactNode } from "react";
import { APP_URL, FOUNDER_CALL_URL, agents, type IconName } from "../data";
import { anchor, block, buttonRow, textLink, wrap } from "../lib/layout";
import { Icon } from "./Icon";
import { scrollToTop } from "../lib/scroll";

/** Small grey caption used inside cards. */
const caption = "block font-normal tracking-normal text-muted-foreground";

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
      <section
        className={cn(
          wrap,
          block,
          anchor,
          "grid grid-cols-[1fr_1.2fr] items-start gap-[7%] border-t border-border max-[950px]:grid-cols-2 max-[950px]:gap-[4%] max-[780px]:grid-cols-1 max-[780px]:gap-9",
        )}
        id="overview"
      >
        <div>
          <Badge variant="eyebrow">Revent AI Lab</Badge>
          <h2 className="mb-[22px]">
            Your team’s work
            <br />
            in one place.
          </h2>
          <p>
            Built for businesses across the GCC, Revent AI Lab brings Arabic and English AI agents
            together in one workspace, with one subscription.
          </p>
          <ul className="my-[26px]">
            {[
              "Connect the tools your team already uses.",
              "Trace each recommendation to its source.",
              "Approve what gets published or paid for.",
            ].map((text) => (
              <li key={text} className="my-3 flex gap-3 before:text-brand before:content-['✓']">
                {text}
              </li>
            ))}
          </ul>
          <Button onClick={onStartTour}>
            Try a sample task <Icon name="right" />
          </Button>
        </div>
        <div className="rounded-[28px] bg-wash px-[7%] pt-[7%] pb-[3%] max-[950px]:p-[4%]">
          <div className="reveal overflow-hidden rounded-[18px] bg-popover text-sm shadow-[0_14px_40px_rgb(22_24_55/.08)] dark:border dark:border-(--border-default) dark:shadow-[0_24px_60px_rgb(0_0_0/.4)]">
            <div className="flex items-center justify-between bg-muted px-[5%] py-3 text-xs text-muted-foreground">
              <span className="text-[9px] text-(--color-brand-purple)">● ● ●</span>{" "}
              app.revent.store/app <span>Owner</span>
            </div>
            <div className="px-[7%] py-[5%] max-[520px]:p-[5%]">
              <small className={caption}>Northwind Trading</small>
              <h3 className="max-[520px]:text-xl">Good afternoon, Lina</h3>
              <div className="my-[15px] flex items-stretch gap-2.5">
                <div className="flex-[1.5] rounded-xl bg-[color-mix(in_srgb,var(--color-brand-purple)_12%,var(--surface-base))] p-3">
                  <small className={caption}>Needs attention</small>
                  <strong className="text-[17px] font-medium tracking-[-0.01em] max-[520px]:text-[15px]">
                    3 drafts to review
                  </strong>
                  <small className={caption}>Growth Officer</small>
                </div>
                <div className="flex-1 rounded-xl bg-muted p-3">
                  <small className={caption}>Agents installed</small>
                  <strong className="text-[17px] font-medium tracking-[-0.01em] max-[520px]:text-[15px]">
                    8
                  </strong>
                </div>
              </div>
              <strong>Agent activity</strong>
              {activity.map((a) => (
                <div
                  className="flex items-center gap-2.5 border-t border-border py-[9px] font-medium max-[520px]:text-[13px]"
                  key={a.name}
                >
                  <img className="w-8 max-[520px]:w-[26px]" src={`/media/${a.art}.webp`} alt="" />
                  <div>
                    {a.name}
                    <small className={caption}>{a.text}</small>
                  </div>
                  <small className={cn(caption, "ml-auto")}>{a.time}</small>
                </div>
              ))}
            </div>
          </div>
          <small className={cn(caption, "pt-[4%] text-center")}>Sample workspace</small>
        </div>
      </section>
      <div
        className={cn(
          wrap,
          "mb-[90px] flex items-center max-[780px]:mb-[58px] max-[520px]:grid max-[520px]:grid-cols-2 max-[520px]:gap-y-[25px]",
        )}
      >
        {[
          ["14", "AI agents"],
          ["9", "Departments"],
          ["2", "Languages"],
          ["1", "Workspace"],
        ].map(([value, label]) => (
          <div
            key={label}
            className="flex-1 text-center font-heading text-[clamp(42px,5vw,70px)] leading-[1.15] font-medium tracking-[-0.035em] not-first:border-l not-first:border-border max-[520px]:nth-3:border-0"
          >
            {value}
            <small className={cn(caption, "pt-2.5 text-base max-[780px]:text-[13px]")}>
              {label}
            </small>
          </div>
        ))}
      </div>
    </>
  );
}

export function Tour() {
  return (
    <section id="tour" className={cn(wrap, block, anchor, "pb-16 text-center max-[780px]:pb-5")}>
      <Badge variant="eyebrow" className="justify-center">
        Product tour · 2 min 26 sec
      </Badge>
      <h2>Inside the workspace.</h2>
      <video
        className="mx-auto aspect-video w-full max-w-[1010px] rounded-3xl bg-night shadow-[0_24px_60px_rgb(22_24_55/.14)] max-[780px]:rounded-xl"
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
    <section
      className={cn(
        wrap,
        block,
        "grid grid-cols-[1fr_1.15fr] items-center gap-[9%] border-t border-border max-[950px]:gap-[5%] max-[780px]:grid-cols-1 max-[780px]:gap-8",
      )}
    >
      <div className="relative grid min-h-[490px] place-items-center content-center gap-6 rounded-[30px] bg-secondary p-[8%] max-[780px]:min-h-[400px]">
        <div className="flex items-center justify-center gap-3 text-[21px] font-medium">
          <img src="/media/3.webp" width="58" alt="" />
          Customer Copilot
        </div>
        <p className="justify-self-start rounded-[22px_22px_22px_4px] bg-popover px-[18px] dark:border dark:border-(--border-default) py-3.5 text-foreground">
          When will my order arrive?
        </p>
        <p
          lang="ar"
          dir="rtl"
          className="justify-self-end rounded-[22px_22px_4px] bg-(--color-navy-850) px-[18px] py-3.5 dark:bg-(--color-brand-indigo) font-(family-name:--font-arabic) leading-[1.7] tracking-normal text-white"
        >
          سيصل طلبك غدًا قبل الساعة الخامسة مساءً.
        </p>
        <small className="flex items-center justify-center gap-2">
          <Icon name="check" /> Draft ready for review
        </small>
      </div>
      <div>
        <Badge variant="eyebrow">Built for the GCC</Badge>
        <h2>
          Two languages.
          <br />
          One workspace.
        </h2>
        <p>
          Draft a response in Arabic, review a proposal in English, or switch the whole workspace to
          a right-to-left layout. Your team can work in the language each customer prefers.
        </p>
        <a className={textLink} href={`${APP_URL}/explore`}>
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
    <section className="bg-night text-white">
      <div className={cn(wrap, block)}>
        <Badge variant="eyebrow">Trust and security</Badge>
        <h2 className="mb-[22px]">
          Check the work.
          <br />
          Keep control.
        </h2>
        <div className="my-14 grid grid-cols-3 gap-x-[5%] gap-y-12 max-[950px]:grid-cols-2 max-[520px]:my-8 max-[520px]:grid-cols-1 max-[520px]:gap-[22px]">
          {trustCards.map((c) => (
            <article
              key={c.title}
              className="reveal border-t border-night-line pt-7 max-[520px]:pt-5"
            >
              <Icon
                name={c.icon}
                className="mb-5 text-2xl text-sky max-[520px]:float-left max-[520px]:mt-[3px] max-[520px]:mr-3 max-[520px]:mb-0 max-[520px]:text-[19px]"
              />
              <h3 className="max-[520px]:text-[21px]">{c.title}</h3>
              <p className="mt-2 text-base text-on-night max-[520px]:clear-both">{c.text}</p>
            </article>
          ))}
        </div>
        <a className={cn(textLink, "hover:text-sky")} href={`${APP_URL}/security`}>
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

const toolIcon = "size-[26px] object-contain max-[780px]:size-5";

export function Integrations() {
  return (
    <section className={cn(wrap, block, anchor, "text-center")} id="integrations">
      <Badge variant="eyebrow" className="justify-center">
        Integrations
      </Badge>
      <h2 className="mb-[22px]">Bring the tools you use.</h2>
      <p className="mx-auto max-w-[620px]">
        Each listing shows which connections the agent supports. Choose what to share before you
        install it.
      </p>
      <div className="mx-auto my-10 flex max-w-[960px] flex-wrap items-center justify-center gap-3 max-[780px]:gap-[7px]">
        {tools.map((t) => (
          <span
            key={t.label}
            className="reveal flex items-center gap-2.5 rounded-[18px] border border-border bg-muted px-5 py-[13px] transition-transform duration-300 hover:[transform:translateY(-4px)] max-[780px]:p-2.5 max-[780px]:text-sm"
          >
            {"logo" in t ? (
              <img
                className={cn(toolIcon, "dark:rounded-md dark:bg-white dark:p-[3px]")}
                alt=""
                src={`/media/tools/${t.logo}.svg`}
              />
            ) : (
              <Icon name={t.icon} className={toolIcon} />
            )}
            {t.label}
          </span>
        ))}
      </div>
      <a className={cn(textLink, "justify-center")} href="#agents">
        Find an agent <Icon name="right" />
      </a>
    </section>
  );
}

export function Brief() {
  return (
    <section
      className={cn(
        wrap,
        "flex items-center justify-between gap-6 rounded-[26px] bg-secondary p-11 dark:border dark:border-border dark:bg-popover max-[780px]:flex-col max-[780px]:items-start max-[780px]:gap-3 max-[780px]:p-[25px] max-[520px]:p-5",
      )}
      id="brief"
    >
      <div>
        <Badge variant="eyebrow">Share with your team</Badge>
        <h3>Revent AI Lab in one page</h3>
        <p className="mt-2 text-base">Get an overview of the agents and the work they do.</p>
      </div>
      <div
        className={cn(
          buttonRow,
          "mt-0 flex-wrap max-[950px]:flex-col max-[780px]:flex-row max-[780px]:justify-start",
        )}
      >
        <Button asChild variant="outline" className="max-[560px]:px-3">
          <a download="Revent-EN.pdf" href="/media/revent-ai-lab-one-pager-en.pdf">
            English PDF ↓
          </a>
        </Button>
        <Button asChild variant="outline" className="max-[560px]:px-3">
          <a download="Revent-AR.pdf" href="/media/revent-ai-lab-one-pager-ar.pdf" lang="ar">
            العربية PDF ↓
          </a>
        </Button>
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
    <section id="updates" className={cn(wrap, block, anchor)}>
      <Badge variant="eyebrow">Changelog</Badge>
      <h2>Product updates.</h2>
      {releases.map((r) => (
        <a
          className="flex items-center gap-[5%] border-t border-border py-8 transition-colors duration-[250ms] hover:bg-muted max-[780px]:relative max-[780px]:flex-col max-[780px]:items-start max-[780px]:gap-3 max-[780px]:px-0 max-[780px]:py-[25px]"
          key={r.week}
          href={`${APP_URL}/changelog#${r.week}`}
        >
          <time className="min-w-[120px] text-muted-foreground">{r.date}</time>
          <div className="max-w-[780px]">
            <h3>{r.title}</h3>
            <p className="mt-2 text-base">{r.text}</p>
          </div>
          <Icon
            name="up"
            className="ml-auto shrink-0 max-[780px]:absolute max-[780px]:top-[26px] max-[780px]:right-[5px]"
          />
        </a>
      ))}
      <a className={textLink} href={`${APP_URL}/changelog`}>
        View all updates <Icon name="right" />
      </a>
    </section>
  );
}

export function Founders() {
  return (
    <section className="bg-wash py-[88px] max-[520px]:py-14">
      <div
        className={cn(
          wrap,
          "grid grid-cols-[1fr_1.2fr] items-center gap-[7%] max-[950px]:grid-cols-2 max-[950px]:gap-[4%] max-[780px]:grid-cols-1 max-[780px]:gap-9",
        )}
      >
        <div>
          <Badge variant="eyebrow">Meet Revent</Badge>
          <h2 className="mb-[22px]">Talk to a founder.</h2>
          <p>
            Bring the task that costs your team the most time. Spend 30 minutes exploring how an
            agent could help.
          </p>
          <Button asChild className="mt-7 w-fit">
            <a href={FOUNDER_CALL_URL}>
              Book 30 minutes <Icon name="up" />
            </a>
          </Button>
        </div>
        <div className="flex items-center justify-center gap-[7%] text-center font-medium max-[520px]:gap-3 max-[520px]:text-sm">
          {[
            { src: "dhananjay", name: "Dhananjay Choubey" },
            { src: "baldeep", name: "Baldeep Singh" },
          ].map((p) => (
            <div key={p.src} className="reveal max-[520px]:flex-1">
              <img
                className="mx-auto mb-[15px] block aspect-square w-[clamp(110px,14vw,185px)] rounded-full object-cover max-[520px]:w-[min(32vw,140px)]"
                src={`/media/${p.src}.jpg`}
                alt=""
              />
              {p.name}
              <small className={caption}>Co-founder, Revent</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "What can I connect?",
    answer:
      "You can connect Google Workspace and select the sources an agent needs, such as Gmail, Sheets, Analytics or Search Console. Access depends on the agent you choose.",
  },
  {
    question: "Who approves the work?",
    answer:
      "Your team does. Agents prepare drafts and recommendations. A person must approve publishing and spending.",
  },
  {
    question: "How do I control access to my data?",
    answer: (
      <>
        Choose which accounts and sources to share. You can revoke access from your Google account.
        Read more about <a href={`${APP_URL}/security`}>Revent’s data controls</a>.
      </>
    ),
  },
  {
    question: "Which agents are free?",
    answer: (
      <>
        SEO War Room and Cap Table Officer are free. Compare the current{" "}
        <a href={`${APP_URL}/pricing`}>plans and pricing</a> to see which other agents are included.
      </>
    ),
  },
  {
    question: "Can I discuss my workflow with someone?",
    answer: (
      <>
        Yes. <a href={FOUNDER_CALL_URL}>Book 30 minutes with a founder</a> to walk through a task
        your team handles regularly.
      </>
    ),
  },
];

export function Faq() {
  return (
    <section className={cn(wrap, block, anchor, "max-w-[820px] border-t border-border")} id="faq">
      <h2>Common questions</h2>
      <Accordion type="single" collapsible>
        {faqs.map((f) => (
          <AccordionItem key={f.question} value={f.question}>
            <AccordionTrigger>{f.question}</AccordionTrigger>
            <AccordionContent className="[&_a]:underline">
              <p>{f.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

export function End() {
  return (
    <section className="relative overflow-hidden bg-wash-soft py-[110px] text-center max-[780px]:py-[75px]">
      <img
        className="absolute top-[5%] -left-[10%] w-1/4 animate-float-slow"
        src="/media/1.webp"
        alt=""
      />
      <img
        className="absolute right-[-10%] bottom-[3%] w-1/4 animate-float-slow"
        src="/media/0.webp"
        alt=""
      />
      <h2 className="text-[min(5vw,78px)] max-[780px]:mx-auto max-[780px]:mb-0 max-[780px]:max-w-[72%] max-[780px]:text-[42px]">
        Put your first agent to work.
      </h2>
      <div className={buttonRow}>
        <Button asChild>
          <a href={`${APP_URL}/signup`}>
            Get started <Icon name="right" />
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={FOUNDER_CALL_URL}>Talk to a founder</a>
        </Button>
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
    <div className={cn(wrap, "border-b border-border py-14")}>
      <h3>Agent guides</h3>
      <div className="mt-6 grid grid-cols-4 gap-3.5 text-[15px] text-muted-foreground max-[950px]:grid-cols-3 max-[780px]:grid-cols-2 max-[520px]:text-sm">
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
    <footer
      className={cn(
        wrap,
        "flex flex-wrap items-center justify-center gap-[18px] py-[42px] text-sm max-[560px]:gap-[15px]",
      )}
    >
      <a
        className="mr-auto flex items-center justify-center max-[780px]:w-full"
        href="/"
        onClick={scrollToTop}
      >
        <img
          className="h-auto w-[123px] dark:hidden"
          src="/media/revent-lab-logo.svg"
          alt="Revent Lab"
        />
        <img
          className="hidden h-auto w-[123px] dark:block"
          src="/media/revent-lab-logo-dark.svg"
          alt="Revent Lab"
        />
      </a>
      {footerLinks.map(([label, path]) => (
        <a key={path} href={`${APP_URL}/${path}`}>
          {label}
        </a>
      ))}
      <small className="max-[560px]:w-full max-[560px]:text-center">© 2026 Revent AI Lab</small>
    </footer>
  );
}
