import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONFIG } from "../data/content.js";
import { Head } from "../components/UI.jsx";
import { burst } from "../lib/fx.js";

const TEXT = CONFIG.letter.replace(/\\n/g, "\n");   // data file stores "\n" escaped

export default function Letter({ prog, upd }) {
  const [opening, setOpening] = useState(false), [n, setN] = useState(prog.letter ? TEXT.length : 0);
  const open = () => { if (opening) return; setOpening(true); setTimeout(() => { upd({ letter: true }); burst(innerWidth / 2, innerHeight / 2, "petal", 22); }, 1100); };
  useEffect(() => { if (!prog.letter || n >= TEXT.length) return; const t = setInterval(() => setN((x) => Math.min(TEXT.length, x + 2)), 38); return () => clearInterval(t); }, [prog.letter, n]);
  return (
    <section className="pb-40">
      <Head n="04" eyebrow="A Letter For You">For your <em>eyes</em> only</Head>
      <div className="mx-auto mt-16 flex min-h-[420px] max-w-2xl items-center justify-center px-5" style={{ perspective: 1200 }}>
        <AnimatePresence mode="wait">
          {!prog.letter ? (
            <motion.button key="env" onClick={open} aria-label="Open the envelope" className="relative h-52 w-[min(86vw,360px)] rounded-md bg-gradient-to-br from-[#ecd6b3] to-[#d4b48a] shadow-[0_40px_80px_-30px_#000]"
              exit={{ y: 120, opacity: 0, scale: .9 }} whileHover={{ y: -6, rotate: -1 }} animate={opening ? { y: 20 } : { y: [0, -8, 0] }} transition={opening ? {} : { duration: 4, repeat: Infinity }}>
              <motion.div className="absolute inset-x-0 top-0 h-28 origin-top bg-gradient-to-b from-[#c9a477] to-[#dcc197]" style={{ clipPath: "polygon(0 0,100% 0,50% 100%)", backfaceVisibility: "hidden" }} animate={{ rotateX: opening ? 180 : 0 }} transition={{ duration: .9 }} />
              <div className="absolute left-1/2 top-[88px] grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full bg-[#5a1428] text-lg text-[#f4d6d3] shadow-lg">♡</div>
              <span className="absolute bottom-4 w-full text-center font-script text-2xl text-[#5a1428]">for Alex — tap to open</span>
            </motion.button>
          ) : (
            <motion.article key="paper" className="relative w-full rounded-sm bg-[#fbf3e6] px-7 py-12 text-[#3b2420] shadow-[0_50px_100px_-40px_#000] md:px-14"
              initial={{ clipPath: "inset(0 0 100% 0)", y: 40 }} animate={{ clipPath: "inset(0 0 0% 0)", y: 0 }} transition={{ duration: 1.6, ease: [.2, .7, .2, 1] }}>
              <p className="whitespace-pre-wrap font-serif text-[1.35rem] italic leading-[1.75] md:text-[1.6rem]">{TEXT.slice(0, n)}<span className="opacity-40">{n < TEXT.length ? "▍" : ""}</span></p>
            </motion.article>)}
        </AnimatePresence>
      </div>
    </section>
  );
}
