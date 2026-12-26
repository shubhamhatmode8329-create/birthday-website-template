import { useEffect, useMemo, useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { attach } from "../lib/fx.js";

/** Floating hearts/petals, pointer-following glow and custom cursor. */
export function Ambient() {
  const reduce = useReducedMotion();
  const gx = useMotionValue(-400), gy = useMotionValue(-400), cx = useSpring(gx, { stiffness: 500, damping: 40 }), cy = useSpring(gy, { stiffness: 500, damping: 40 });
  const ring = useRef(null);
  const items = useMemo(() => Array.from({ length: 14 }, (_, i) => ({ c: ["♡", "✦", "❀", "♥"][i % 4], l: Math.random() * 100, s: 12 + Math.random() * 18, d: 14 + Math.random() * 14, w: -Math.random() * 20 })), []);
  useEffect(() => {
    const m = (e) => { gx.set(e.clientX); gy.set(e.clientY); ring.current?.setAttribute("data-big", e.target.closest?.("button,a,input,figure,[data-hover]") ? "1" : "0"); };
    addEventListener("pointermove", m); return () => removeEventListener("pointermove", m);
  }, [gx, gy]);
  const fine = typeof matchMedia !== "undefined" && matchMedia("(hover:hover) and (pointer:fine)").matches;
  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden" aria-hidden>
      {!reduce && items.map((h, i) => <span key={i} className="absolute bottom-[-40px] text-[var(--ac)]" style={{ left: h.l + "%", fontSize: h.s, animation: `floaty ${h.d}s linear ${h.w}s infinite` }}>{h.c}</span>)}
      {fine && <>
        <motion.div className="absolute h-72 w-72 rounded-full opacity-40 blur-3xl" style={{ x: cx, y: cy, translateX: "-50%", translateY: "-50%", background: "radial-gradient(circle,var(--ac),transparent 70%)" }} />
        <motion.div ref={ring} data-big="0" className="absolute z-[99] h-3 w-3 rounded-full border border-[var(--fg)] bg-[var(--ac)]/40 transition-[width,height] duration-200 data-[big='1']:h-10 data-[big='1']:w-10 mix-blend-difference" style={{ x: cx, y: cy, translateX: "-50%", translateY: "-50%" }} />
      </>}
    </div>
  );
}

/** Full-screen canvas used by lib/fx.js */
export function FxCanvas() {
  const ref = useRef(null);
  useEffect(() => { const c = ref.current, fit = () => { c.width = innerWidth; c.height = innerHeight; }; fit(); attach(c); addEventListener("resize", fit); return () => removeEventListener("resize", fit); }, []);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[60]" aria-hidden />;
}
