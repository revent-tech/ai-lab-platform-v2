import { useEffect, useRef, useState, type PointerEvent } from "react";

/** Open state, refs and dismiss behaviour (outside click, Escape, focus leaving) of both menus. */
export function useHeaderMenus() {
  const [navOpen, setNavOpen] = useState(false);
  const [resOpen, setResOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const resourcesRef = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  // On desktop with a mouse, the Resources menu also opens on hover.
  const canHover = (e: PointerEvent) =>
    e.pointerType === "mouse" && matchMedia("(min-width: 961px)").matches;
  const hoverOpen = (e: PointerEvent) => {
    if (!canHover(e)) return;
    clearTimeout(hoverTimer.current);
    setResOpen(true);
  };
  const hoverClose = (e: PointerEvent) => {
    if (!canHover(e)) return;
    hoverTimer.current = window.setTimeout(() => setResOpen(false), 150);
  };
  useEffect(() => () => clearTimeout(hoverTimer.current), []);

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

  return {
    navOpen,
    setNavOpen,
    resOpen,
    setResOpen,
    headerRef,
    navRef,
    menuRef,
    resourcesRef,
    hoverOpen,
    hoverClose,
  };
}
