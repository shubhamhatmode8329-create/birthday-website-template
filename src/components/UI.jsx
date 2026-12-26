import { motion, useMotionValue, useSpring } from "framer-motion";

/** Magnetic pill button: leans toward the pointer, presses on tap. */
export function Btn({ children, ghost = false, className = "", ...p }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 }), sy = useSpring(y, { stiffness: 220, damping: 16 });
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * .22); y.set((e.clientY - r.top - r.height / 2) * .3); };
  return (
    <motion.button style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }} whileTap={{ scale: .94 }}
      className={`rounded-full px-7 py-3.5 text-[.74rem] font-medium uppercase tracking-[.22em] transition-opacity disabled:opacity-40 disabled:pointer-events-none ${ghost ? "border border-[var(--line)] text-[var(--fg)] backdrop-blur" : "bg-[var(--fg)] text-[var(--bg)] shadow-[0_10px_40px_-10px_var(--ac)]"} ${className}`} {...p}>
      {children}
    </motion.button>
  );
}

/** Section heading: numbered eyebrow + large serif title (use <em> for the italic accent). */
export function Head({ n, eyebrow, children }) {
  return (
    <header className="mx-auto max-w-5xl px-6 pt-28 text-center md:pt-32">
      <motion.p className="eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }}>{n} — {eyebrow}</motion.p>
      <motion.h2 className="h1 mt-5" initial={{ opacity: 0, y: 40, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: .35, duration: 1, ease: [.2, .7, .2, 1] }}>{children}</motion.h2>
    </header>
  );
}

export const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: .9, delay, ease: [.2, .7, .2, 1] }}>{children}</motion.div>
);

/** Word-by-word blur-in text. */
export const Words = ({ text, delay = 0, step = .06, className = "" }) => (
  <p className={className}>{text.split(" ").map((w, i) => (
    <motion.span key={i} className="inline-block" initial={{ opacity: 0, filter: "blur(8px)", y: 8 }} animate={{ opacity: 1, filter: "blur(0px)", y: 0 }} transition={{ delay: delay + i * step, duration: .7 }}>{w}&nbsp;</motion.span>
  ))}</p>
);
