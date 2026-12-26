import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Pause, Play, X, ChevronLeft, ChevronRight } from "lucide-react";
import { CONFIG } from "../data/content.js";
import { Head } from "../components/UI.jsx";
import { burst } from "../lib/fx.js";
import { asset } from "../lib/util.js";

const P = CONFIG.photos, N = P.length;

function Lightbox({ i, setI, close }) {
  const [play, setPlay] = useState(false);
  const step = (d) => setI((x) => (x + d + N) % N);
  useEffect(() => {
    const k = (e) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, []);
  useEffect(() => { if (!play) return; const t = setInterval(() => step(1), 3200); return () => clearInterval(t); }, [play]);
  const ib = "grid h-12 w-12 place-items-center rounded-full border border-white/25 text-white backdrop-blur hover:bg-white/15";
  return createPortal(
    <motion.div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#12040a]/95 p-4" data-theme="dark" role="dialog" aria-label="Photo viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button className={`${ib} absolute right-4 top-4`} onClick={close} aria-label="Close"><X size={20} /></button>
      <AnimatePresence mode="wait">
        <motion.img key={i} src={asset(P[i].src)} alt={P[i].caption} className="max-h-[72vh] max-w-full rounded-lg object-contain shadow-2xl" drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={.4}
          onDragEnd={(_, o) => { if (o.offset.x < -80) step(1); if (o.offset.x > 80) step(-1); }}
          initial={{ opacity: 0, scale: .94, x: 40 }} animate={{ opacity: 1, scale: 1, x: 0 }} exit={{ opacity: 0, scale: 1.04, x: -40 }} transition={{ duration: .4 }} />
      </AnimatePresence>
      <p className="mt-5 max-w-xl text-center font-serif text-2xl italic text-[#f7ebdd]">{P[i].caption}</p>
      <div className="mt-5 flex items-center gap-3 text-white">
        <button className={ib} onClick={() => step(-1)} aria-label="Previous photo"><ChevronLeft /></button>
        <button className={ib} onClick={() => setPlay(!play)} aria-label={play ? "Stop slideshow" : "Start slideshow"}>{play ? <Pause size={18} /> : <Play size={18} />}</button>
        <button className={ib} onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); burst(r.x, r.y, "heart", 14); }} aria-label="Love this photo"><Heart size={18} /></button>
        <button className={ib} onClick={() => step(1)} aria-label="Next photo"><ChevronRight /></button>
      </div>
      <p className="mt-3 text-xs tracking-[.3em] text-white/60">{i + 1} / {N}</p>
    </motion.div>, document.body);
}

export default function Gallery({ upd }) {
  const [open, setOpen] = useState(null), [loaded, setLoaded] = useState({});
  const show = (i) => { setOpen(i); upd({ gallery: true }); };
  return (
    <section className="pb-40">
      <Head n="07" eyebrow="Photo Gallery">Twenty <em>frames</em> of us</Head>
      <p className="mt-6 text-center text-sm tracking-widest text-[var(--mut)]">Tap any photo · swipe or use ← → keys · slideshow inside</p>
      <div className="mx-auto mt-14 max-w-7xl columns-2 gap-3 px-4 md:columns-3 md:gap-5 lg:columns-4">
        {P.map((p, i) => (
          <motion.figure key={i} className="group relative mb-3 break-inside-avoid overflow-hidden rounded-2xl md:mb-5" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: .8, delay: (i % 4) * .08 }}>
            <button className="block w-full" onClick={() => show(i)} aria-label={`Open photo ${i + 1}: ${p.caption}`}>
              <img src={asset(p.src)} alt={p.caption} loading="lazy" decoding="async" onLoad={() => setLoaded((l) => ({ ...l, [i]: 1 }))}
                className={`w-full transition duration-[1200ms] group-hover:scale-110 ${loaded[i] ? "opacity-100 blur-0" : "opacity-0 blur-lg"}`} />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2b0b16]/90 to-transparent p-4 text-left font-serif text-lg italic text-[#f7ebdd] opacity-0 transition group-hover:opacity-100">{p.caption}</figcaption>
            </button>
          </motion.figure>))}
      </div>
      <AnimatePresence>{open !== null && <Lightbox i={open} setI={setOpen} close={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
