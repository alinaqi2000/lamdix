"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Hero3D = dynamic(() => import("./Hero3D").then((m) => m.Hero3D), { ssr: false });
const LambdaMark3D = dynamic(() => import("./LambdaMark3D").then((m) => m.LambdaMark3D), { ssr: false });

type Frameloop = "always" | "never";

// Devices stuck on a software GL rasterizer (VMs, no GPU accel, headless lab
// environments) can't afford a continuous WebGL render loop — they get the
// static poster instead. Same treatment as prefers-reduced-motion.
function isSoftwareGL(): boolean {
  // ?glcapture=1 is the visual-check escape hatch: force the canvas on even
  // under software GL so screenshots can capture it.
  if (typeof window !== "undefined" && window.location.search.includes("glcapture=1")) return false;
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl") || c.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    return /swiftshader|llvmpipe|softpipe|software raster|basic render|angle \(google/i.test(renderer);
  } catch {
    return true;
  }
}

export function Hero3DLoader() {
  const [active, setActive] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);
  const [fl, setFl] = useState<Frameloop>("never");
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || isSoftwareGL()) {
      setReduced(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    // Absurdly tall viewports only occur in full-page screenshot compositing;
    // pause the canvas there so the giant framebuffer doesn't stall capture.
    const huge = window.matchMedia("(min-height: 2600px)");
    const apply = () => setFl(onScreen.current && !document.hidden && !huge.matches ? "always" : "never");
    const io = new IntersectionObserver(([e]) => {
      onScreen.current = e.isIntersecting;
      if (e.isIntersecting) setActive(true);
      apply();
    }, { rootMargin: "100px" });
    io.observe(el);
    const onVis = () => apply();
    document.addEventListener("visibilitychange", onVis);
    huge.addEventListener("change", apply);
    const t = setTimeout(() => setReady(true), 1400);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      huge.removeEventListener("change", apply);
      clearTimeout(t);
    };
  }, []);

  const frameloop: Frameloop = reduced ? "never" : fl;

  return (
    <div className="hero-bg" ref={ref} aria-hidden="true" data-frameloop={frameloop}>
      {/* Server-stable responsive poster — no viewport sniffing, no hydration
          mismatch, and mobile never fetches the desktop asset. */}
      <picture>
        <source media="(max-width: 760px)" srcSet="/images/hero-poster-mobile.webp" />
        <img
          src="/images/hero-poster.webp"
          alt=""
          className="hero-poster"
          width={1920}
          height={1200}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      {!reduced && active && <div className={ready ? "hero-canvas on" : "hero-canvas"}><Hero3D frameloop={frameloop} /><LambdaMark3D /></div>}
    </div>
  );
}
