import { useEffect, useRef, useState } from "react";
import { APP_URL, FOUNDER_CALL_URL, type IconName } from "../data";
import { Icon } from "./Icon";

const SECTION_IDS = [
  "overview",
  "agents",
  "tour",
  "how",
  "integrations",
  "brief",
  "updates",
  "faq",
];
const NAV_IDS = ["overview", "agents", "how"];

const resources: { href: string; icon: IconName; label: string }[] = [
  { href: "#tour", icon: "play", label: "Video tour" },
  { href: "#integrations", icon: "pulse", label: "Integrations" },
  { href: "#brief", icon: "pages", label: "Product briefs" },
  { href: "#updates", icon: "growth", label: "Product updates" },
  { href: "#faq", icon: "support", label: "FAQs" },
  { href: `${APP_URL}/security`, icon: "shield", label: "Security" },
  { href: `${APP_URL}/changelog`, icon: "history", label: "Changelog" },
  { href: FOUNDER_CALL_URL, icon: "hr", label: "Talk to a founder" },
];

export function Header() {
  const [navOpen, setNavOpen] = useState(false);
  const [resOpen, setResOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState("overview");
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const resourcesRef = useRef<HTMLButtonElement>(null);

  // Pin the bar and highlight the nav item for the section in view.
  useEffect(() => {
    function update() {
      setPinned(window.scrollY > 18);
      const threshold = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 4;
      let id = "overview";
      for (const sectionId of SECTION_IDS) {
        const el = document.getElementById(sectionId);
        if (!el) continue;
        if (
          el.getBoundingClientRect().top - parseFloat(getComputedStyle(el).scrollMarginTop) <=
          threshold
        )
          id = sectionId;
      }
      setActive(id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Close menus when the layout leaves the mobile breakpoint.
  useEffect(() => {
    const query = matchMedia("(max-width: 960px)");
    const close = () => {
      setNavOpen(false);
      setResOpen(false);
    };
    query.addEventListener("change", close);
    return () => query.removeEventListener("change", close);
  }, []);

  useEffect(() => {
    const closeAll = () => {
      setNavOpen(false);
      setResOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest("#menu, #resources")) closeAll();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (resOpen) {
        setResOpen(false);
        resourcesRef.current?.focus();
      } else if (navOpen) {
        setNavOpen(false);
        menuRef.current?.focus();
      }
    };
    const onFocusIn = (e: FocusEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) closeAll();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [navOpen, resOpen]);

  useEffect(() => {
    if (navOpen) navRef.current?.querySelector("a")?.focus({ preventScroll: true });
  }, [navOpen]);

  const current = (id: string) => (active === id ? "location" : undefined);
  const resourcesActive = !NAV_IDS.includes(active);

  return (
    <header ref={headerRef} className={pinned ? "pinned" : undefined}>
      <div className="wrap bar">
        <a className="logo" href="#top">
          <img src="/media/revent-lab-logo.svg" alt="Revent Lab" />
        </a>
        <nav
          ref={navRef}
          id="navigation"
          aria-label="Main"
          className={navOpen ? "open" : undefined}
        >
          <a href="#overview" aria-current={current("overview")}>
            <Icon name="grid" />
            Product
          </a>
          <a href="#agents" aria-current={current("agents")}>
            Agents
          </a>
          <a href="#how" aria-current={current("how")}>
            How it works
          </a>
          <a href={`${APP_URL}/pricing`}>Pricing</a>
          <button
            ref={resourcesRef}
            id="resources"
            aria-controls="links"
            aria-expanded={resOpen}
            aria-current={resourcesActive ? "location" : undefined}
            onClick={() => setResOpen((open) => !open)}
          >
            Resources <Icon name="down" />
          </button>
          <div id="links" hidden={!resOpen}>
            {resources.map((r) => (
              <a key={r.label} href={r.href}>
                <Icon name={r.icon} />
                {r.label}
              </a>
            ))}
          </div>
          <a className="mobile-login" href={`${APP_URL}/login`}>
            Sign in <Icon name="up" />
          </a>
        </nav>
        <div className="actions">
          <a href={`${APP_URL}/login`}>Sign in</a>
          <a className="btn small" href={`${APP_URL}/signup`}>
            Get started <Icon name="up" />
          </a>
          <button
            ref={menuRef}
            id="menu"
            aria-label="Toggle navigation"
            aria-controls="navigation"
            aria-expanded={navOpen}
            onClick={() => {
              setNavOpen((open) => !open);
              setResOpen(false);
            }}
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
