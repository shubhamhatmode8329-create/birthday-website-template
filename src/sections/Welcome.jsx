import { motion } from "framer-motion";
import { Btn } from "../components/UI.jsx";
import { burst } from "../lib/fx.js";

export default function Welcome({ go }) {
  const begin = () => { burst(innerWidth / 2, innerHeight / 2, "heart", 36); setTimeout(() => go(1), 450); };
  return (
    <section className="relative grid min-h-[100svh] place-items-center overflow-hidden px-6 text-center">
      <motion.div className="absolute left-1/2 top-0 w-px bg-gradient-to-b from-transparent via-[var(--ac)] to-transparent" initial={{ height: 0 }} animate={{ height: "28vh" }} transition={{ duration: 2, delay: .2 }} />
      <div>
        <motion.p className="font-script text-5xl text-[var(--ac)] md:text-7xl" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .9, duration: 1.4 }}>Welcome to</motion.p>
        <h1 className="font-serif italic leading-[.82] tracking-tight text-[clamp(5.5rem,24vw,17rem)]" aria-label="Alex's World">
          {"Alex's".split("").map((c, i) => (
            <motion.span key={i} className="inline-block" initial={{ opacity: 0, y: 90, rotate: 6, filter: "blur(18px)" }} animate={{ opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" }}
              transition={{ delay: 1.3 + i * .09, duration: 1.2, ease: [.2, .7, .2, 1] }}>{c}</motion.span>))}
        </h1>
        <motion.p className="mt-2 text-[.8rem] uppercase tracking-[.9em] text-[var(--mut)] md:text-sm" initial={{ opacity: 0, letterSpacing: "1.4em" }} animate={{ opacity: 1, letterSpacing: ".9em" }} transition={{ delay: 2.2, duration: 1.8 }}>World</motion.p>
        <motion.div className="mt-14 flex flex-col items-center gap-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }}>
          <span className="eyebrow">14 · 01 · 2030 — a birthday, in a little world</span>
          <Btn onClick={begin}>Let's Begin →</Btn>
        </motion.div>
      </div>
    </section>
  );
}
