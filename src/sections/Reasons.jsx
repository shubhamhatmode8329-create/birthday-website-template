import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { CONFIG } from "../data/content.js";
import { Btn, Head } from "../components/UI.jsx";
import { burst } from "../lib/fx.js";
import { pad } from "../lib/util.js";

const R = CONFIG.reasons;
export default function Reasons({ prog, upd }) {
  const [cur, setCur] = useState(null), seen = new Set(prog.reasons);
  const pick = (i) => { setCur(i); if (!seen.has(i)) upd((p) => ({ reasons: [...p.reasons, i] })); burst(innerWidth / 2, innerHeight * .4, "heart", 7); };
  const rand = () => { const left = R.map((_, i) => i).filter((i) => !seen.has(i)), pool = left.length ? left : R.map((_, i) => i); pick(pool[Math.random() * pool.length | 0]); };
  return (
    <section className="pb-44">
      <Head n="05" eyebrow="100 Reasons Why I Love You">A hundred <em>little</em> reasons</Head>
      <div className="mx-auto mt-14 grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="text-center" style={{ perspective: 1400 }}>
          <AnimatePresence mode="wait">
            <motion.div key={cur ?? "x"} className="mx-auto grid min-h-[340px] max-w-md place-items-center rounded-[2rem] border border-[var(--line)] bg-[var(--bg2)]/70 p-10 shadow-[0_40px_80px_-40px_var(--ac)] backdrop-blur"
              initial={{ rotateY: -90, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} exit={{ rotateY: 90, opacity: 0 }} transition={{ duration: .55 }}>
              {cur === null ? <p className="font-serif text-3xl italic text-[var(--mut)]">Choose a number — or let me surprise you.</p> : (
                <div><p className="font-serif text-8xl italic text-[var(--ac)]">{pad(cur + 1)}</p><p className="mt-6 font-serif text-3xl leading-snug md:text-4xl">{R[cur]}</p></div>)}
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex flex-col items-center gap-4"><Btn onClick={rand}>Random reason</Btn>
            <p className="eyebrow">{seen.size} / 100 discovered</p></div>
        </div>
        <div className="grid grid-cols-10 gap-1.5 sm:gap-2" role="list">
          {R.map((_, i) => (
            <motion.button key={i} role="listitem" aria-label={`Reason ${i + 1}`} onClick={() => pick(i)} whileHover={{ scale: 1.25 }} whileTap={{ scale: .9 }}
              initial={{ opacity: 0, scale: .6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: (i % 10) * .03 }}
              className={`aspect-square rounded-full text-[.6rem] font-medium sm:text-[.7rem] ${seen.has(i) ? "bg-[var(--ac)] text-[var(--bg)]" : "border border-[var(--line)] text-[var(--mut)]"} ${cur === i ? "ring-2 ring-[var(--fg)]" : ""}`}>{i + 1}</motion.button>))}
        </div>
      </div>
    </section>
  );
}
