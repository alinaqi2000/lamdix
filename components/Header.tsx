"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Logo } from "./Logo";
import { Icon, IconBox } from "./Icon";
import { nav, site } from "@/lib/site";
import { services } from "@/lib/services";
import { serviceExtras } from "@/lib/serviceExtras";
import { images } from "@/lib/images";

const MEGA_DESC: Record<string, string> = {
  "custom-software-development": "Web, mobile & enterprise platforms",
  "ai-agents-and-chatbots": "Grounded assistants & tool agents",
  "voice-ai-and-calling-agents": "Inbound & outbound voice automation",
  "calling-campaigns": "Consent-first outreach programs",
  "customer-support": "Support ops — humans plus AI",
  "cloud-and-product-engineering": "Cloud, DevOps & product engineering",
};

export function Header() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [showMega, setShowMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const megaLiRef = useRef<HTMLLIElement>(null);
  const megaTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverOpened = useRef(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const reduced = useReducedMotion();

  const clearMegaTimer = () => {
    if (megaTimer.current) { clearTimeout(megaTimer.current); megaTimer.current = null; }
  };
  const scheduleMegaClose = () => {
    clearMegaTimer();
    megaTimer.current = setTimeout(() => setMega(false), 180);
  };

  useEffect(() => () => clearMegaTimer(), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); setMega(false); }, [pathname]);

  useEffect(() => {
    if (mega) setShowMega(true);
    else hoverOpened.current = false;
  }, [mega]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => { if (e.matches) setOpen(false); };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (mega) { setMega(false); triggerRef.current?.focus(); }
        else if (open) { setOpen(false); toggleRef.current?.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, mega]);

  useEffect(() => {
    if (!mega) return;
    const onDown = (e: PointerEvent) => {
      if (megaLiRef.current && !megaLiRef.current.contains(e.target as Node)) setMega(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [mega]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (open) overlayRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    if (!open || !overlayRef.current) return;
    const el = overlayRef.current;
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const items = el.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", trap);
    return () => document.removeEventListener("keydown", trap);
  }, [open]);

  const [svcOpen, setSvcOpen] = useState(false);

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="header-pill">
          <Link href="/" aria-label="Lamdix — home" onClick={() => setOpen(false)}>
            <Logo />
          </Link>
          <nav aria-label="Primary">
            <ul className="nav-links">
              {nav.map((item) => (
                <li
                  key={item.href}
                  className="mega-wrap"
                  ref={"mega" in item && item.mega ? megaLiRef : undefined}
                  onPointerEnter={"mega" in item && item.mega ? (e) => {
                    if (e.pointerType !== "mouse") return;
                    clearMegaTimer();
                    hoverOpened.current = true;
                    setMega(true);
                  } : undefined}
                  onPointerLeave={"mega" in item && item.mega ? (e) => {
                    if (e.pointerType !== "mouse") return;
                    scheduleMegaClose();
                  } : undefined}
                  onBlur={"mega" in item && item.mega ? (e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) setMega(false);
                  } : undefined}
                >
                  {"mega" in item && item.mega ? (
                    <>
                      <button
                        ref={triggerRef}
                        className="mega-trigger"
                        aria-expanded={mega}
                        aria-controls="mega-services"
                        onClick={(e) => {
                          if (e.detail > 0 && hoverOpened.current && mega) return;
                          setMega((v) => !v);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "ArrowDown") {
                            e.preventDefault();
                            setMega(true);
                            requestAnimationFrame(() => {
                              megaLiRef.current?.querySelector<HTMLElement>("#mega-services a")?.focus();
                            });
                          }
                        }}
                      >
                        {item.label}
                        <span className="mega-chev" aria-hidden="true" />
                      </button>
                      {showMega && (
                        <motion.div
                          className="mega-hover"
                          id="mega-services"
                          initial={reduced ? { opacity: 0, x: "-50%" } : { opacity: 0, y: -8, scale: 0.985, x: "-50%" }}
                          animate={
                            mega
                              ? reduced ? { opacity: 1, x: "-50%" } : { opacity: 1, y: 0, scale: 1, x: "-50%" }
                              : reduced ? { opacity: 0, x: "-50%" } : { opacity: 0, y: -8, scale: 0.985, x: "-50%" }
                          }
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          onAnimationComplete={() => { if (!mega) setShowMega(false); }}
                        >
                            <div className="mega-card">
                              <div className="mega-main">
                                <div className="mega-head">
                                  <span className="mega-eyebrow">Services</span>
                                  <Link href="/services" className="mega-all" onClick={() => setMega(false)}>
                                    All services <Icon icon="ArrowRightSolid" size={12} />
                                  </Link>
                                </div>
                                <div className="mega-grid">
                                  {services.map((s) => (
                                    <Link key={s.slug} href={`/services/${s.slug}`} className="mega-item" onClick={() => setMega(false)}>
                                      <IconBox icon={serviceExtras[s.slug].icon} size={18} />
                                      <span className="mi-txt">
                                        <b>{s.title}</b>
                                        <span>{MEGA_DESC[s.slug] ?? ""}</span>
                                      </span>
                                      <Icon icon="ArrowRightSolid" size={14} className="mi-arrow" />
                                    </Link>
                                  ))}
                                </div>
                              </div>
                              <Link href="/industries" className="mega-feature p-edge" onClick={() => setMega(false)}>
                                <span className="tint-img">
                                  <Image src={images.cityNight.file} alt="" fill sizes="300px" />
                                </span>
                                <span className="mf-label">By industry</span>
                                <b>Solutions shaped to your sector</b>
                                <span className="mf-link">View industries <Icon icon="ArrowRightSolid" size={12} /></span>
                              </Link>
                            </div>
                        </motion.div>
                      )}
                    </>
                  ) : (
                    <Link href={item.href}>{item.label}</Link>
                  )}
                </li>
              ))}
              <li>
                <Link href="/contact" className="nav-cta">Start a project</Link>
              </li>
            </ul>
          </nav>
          <button
            ref={toggleRef}
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-overlay"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon icon={open ? "XmarkSolid" : "MenuHamburger1Solid"} size={20} />
          </button>
        </div>
      </header>
      {open && (
        <div className="mobile-overlay" id="mobile-overlay" ref={overlayRef} role="dialog" aria-modal="true" aria-label="Menu"><div className="aurora" aria-hidden="true" />
          <nav aria-label="Mobile">
            <button className="mo-acc-btn" aria-expanded={svcOpen} onClick={() => setSvcOpen((v) => !v)}>
              <span style={{ display: "flex", gap: 18, alignItems: "center" }}><span className="n">01</span>Services</span>
              <Icon icon="ArrowRightSolid" size={20} className={svcOpen ? "mo-chev open" : "mo-chev"} />
            </button>
            {svcOpen && (
              <div className="mo-svc">
                {services.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} onClick={() => setOpen(false)}>
                    <IconBox icon={serviceExtras[s.slug].icon} size={16} />
                    {s.title}
                  </Link>
                ))}
              </div>
            )}
            {nav.filter((n) => !("mega" in n && n.mega)).map((item, i) => (
              <Link key={item.href} href={item.href} className="mo-link" onClick={() => setOpen(false)}>
                <span className="n">{String(i + 2).padStart(2, "0")}</span>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mo-foot">
            <Link href="/contact" className="btn btn-teal" onClick={() => setOpen(false)}>Start a project</Link>
            <a className="contact-mail" href={`mailto:${site.email}`}>{site.email}</a>
            <div className="mo-legal">
              <Link href="/privacy" onClick={() => setOpen(false)}>Privacy</Link>
              <Link href="/terms" onClick={() => setOpen(false)}>Terms</Link>
              <Link href="/refund-policy" onClick={() => setOpen(false)}>Refunds</Link>
              <span>© {new Date().getFullYear()} Lamdix</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
