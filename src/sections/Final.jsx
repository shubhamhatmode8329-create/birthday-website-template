import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONFIG } from "../data/content.js";
import { Btn, Words } from "../components/UI.jsx";
import { burst, fireworks } from "../lib/fx.js";

const FIVE = [0, 1, 2, 3, 4];
export default function Final({ go }) {
  const [lit, setLit] = useState([false, false, false, false, false]), [blown, setBlown] = useState(false);
  const all = lit.every(Boolean);
  useEffect(() => { const t = setTimeout(() => burst(innerWidth / 2, innerHeight * .3, "spark", 30), 900); return () => clearTimeout(t); }, []);
  const light = (i) => setLit((l) => l.map((v, k) => (k === i ? true : v)));
  const lightAll = () => FIVE.forEach((i) => setTimeout(() => light(i), i * 260));
  const blow = () => { setBlown(true); setLit(lit.map(() => false)); fireworks(10); burst(innerWidth / 2, innerHeight / 2, "confetti", 160); setTimeout(() => burst(innerWidth / 2, innerHeight * .6, "heart", 40), 1200); };
  const replay = () => { setBlown(false); setLit([false, false, false, false, false]); go(0); };
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center px-6 pb-44 pt-24 text-center">
      <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .4 }}>12 — The Grand Finale</motion.p>
      <motion.h2 className="mt-4 font-script text-[clamp(3.8rem,13vw,9.5rem)] leading-[.9] text-[var(--ac)]" initial={{ opacity: 0, scale: .8, filter: "blur(16px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} transition={{ duration: 1.8 }}>Happy Birthday, <span className="text-[var(--fg)]">Alex</span></motion.h2>
      <div className="relative mt-24 w-[min(80vw,340px)]" aria-label="Birthday cake">
        <div className="absolute -top-[74px] left-0 right-0 flex justify-center gap-5 px-6">
          {FIVE.map((i) => (
            <button key={i} onClick={() => light(i)} aria-label={`Light candle ${i + 1}`} className="relative h-[70px] w-3.5 rounded-t bg-[repeating-linear-gradient(135deg,#fff6ea_0_6px,#e0a99a_6px_12px)]">
              <AnimatePresence>{lit[i] && <motion.i key="f" className="absolute -top-7 left-1/2 h-7 w-4 -translate-x-1/2 rounded-[50%_50%_50%_50%/65%_65%_35%_35%] bg-gradient-to-t from-[#ff8a3d] via-[#ffd36e] to-white shadow-[0_0_30px_10px_rgba(255,190,90,.65)]" initial={{ scale: 0 }} animate={{ scale: [1, 1.12, .95, 1.05, 1], rotate: [-3, 3, -2, 2, 0] }} transition={{ repeat: Infinity, duration: .9 }} exit={{ scale: 0, opacity: 0, y: -14, transition: { duration: .35, repeat: 0 } }} />}</AnimatePresence>
            </button>))}
        </div>
        <div className="relative mx-auto h-14 w-[58%] rounded-t-2xl bg-[#e8b4b8]"><div className="drip absolute inset-x-0 top-0 h-4" /></div>
        <div className="relative mx-auto h-16 w-[80%] bg-[#c97d8a]"><div className="drip absolute inset-x-0 top-0 h-4" /></div>
        <div className="relative h-[72px] w-full rounded-b-xl bg-[#8c2f3f]"><div className="drip absolute inset-x-0 top-0 h-4" /><span className="absolute inset-0 grid place-items-center font-script text-3xl text-[#fff6ea]">Alex</span></div>
        <div className="mx-auto -mt-1 h-3 w-[116%] -translate-x-[7%] rounded-full bg-[#d8b98a] shadow-xl" />
      </div>
      <div className="mt-14 flex flex-wrap justify-center gap-4">
        {!blown && (all ? <Btn onClick={blow}>Make a wish & blow 🕯️</Btn> : <Btn onClick={lightAll}>Light the candles</Btn>)}
        {blown && <Btn ghost onClick={replay}>Replay ↺</Btn>}
      </div>
      {blown && <Words text={CONFIG.finalMessage} delay={1.2} step={.09} className="mx-auto mt-14 max-w-2xl font-serif text-3xl italic leading-snug md:text-4xl" />}
      {!blown && <p className="mt-6 text-sm tracking-widest text-[var(--mut)]">tap each candle, or light them all</p>}
    </section>
  );
}
