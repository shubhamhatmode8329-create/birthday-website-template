import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONFIG } from "../data/content.js";
import { Head } from "../components/UI.jsx";
import { pad } from "../lib/util.js";

const Digit = ({ v }) => (
  <span className="relative inline-block h-[1.05em] overflow-hidden align-top">
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span key={v} className="inline-block" initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ duration: .5, ease: [.2, .7, .2, 1] }}>{v}</motion.span>
    </AnimatePresence>
  </span>
);

export default function Countdown() {
  const target = new Date(CONFIG.birthday).getTime();
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const d = Math.max(0, target - now), done = target - now <= 0;
  const cells = [["Days", d / 864e5 | 0], ["Hours", d / 36e5 % 24 | 0], ["Minutes", d / 6e4 % 60 | 0], ["Seconds", d / 1e3 % 60 | 0]];
  return (
    <section className="pb-40">
      <Head n="02" eyebrow="Birthday Countdown">Until your <em>day</em></Head>
      {done ? <p className="mt-16 text-center font-script text-6xl text-[var(--ac)] md:text-8xl">It's today, Alex 🎉</p> : (
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-px px-6 md:grid-cols-4">
          {cells.map(([l, v], i) => (
            <motion.div key={l} className="border border-[var(--line)] px-2 py-10 text-center md:py-16" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .6 + i * .12, duration: .9 }}>
              <div className="font-serif text-[clamp(3.5rem,11vw,7.5rem)] font-light italic leading-none tabular-nums"><Digit v={pad(v)[0]} /><Digit v={pad(v)[1]} /></div>
              <div className="eyebrow mt-4">{l}</div>
            </motion.div>))}
        </div>)}
      <p className="mx-auto mt-14 max-w-md px-6 text-center font-serif text-2xl italic text-[var(--mut)]">Every second brings you closer to your day.</p>
    </section>
  );
}
