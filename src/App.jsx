import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp, Menu, Music, X } from "lucide-react";
import { CONFIG } from "./data/content.js";
import useAudio from "./hooks/useAudio.js";
import { Ambient, FxCanvas } from "./components/Ambient.jsx";
import { Btn } from "./components/UI.jsx";
import { burst, fireworks } from "./lib/fx.js";
import { pad } from "./lib/util.js";
import Welcome from "./sections/Welcome.jsx"; import Countdown from "./sections/Countdown.jsx"; import Story from "./sections/Story.jsx";
import Letter from "./sections/Letter.jsx"; import Reasons from "./sections/Reasons.jsx"; import Memories from "./sections/Memories.jsx";
import Gallery from "./sections/Gallery.jsx"; import Songs from "./sections/Songs.jsx"; import Gifts from "./sections/Gifts.jsx";
import Hug from "./sections/Hug.jsx"; import Secret from "./sections/Secret.jsx"; import Final from "./sections/Final.jsx";

// id, label, component, colour theme, transition style, Next-button label, Back-button label
const PAGES = [
  ["welcome", "Welcome", Welcome, "dark", "fade", "Let's Begin →", ""],
  ["countdown", "Countdown", Countdown, "light", "zoom", "Continue Our Story →", "← Back"],
  ["story", "Our Love Story", Story, "light", "slideY", "Open My Letter →", "← Previous"],
  ["letter", "A Letter For You", Letter, "dark", "veil", "Discover Why I Love You →", "← Previous"],
  ["reasons", "100 Reasons", Reasons, "blush", "flip", "Relive Our Memories →", "← Back"],
  ["memories", "Memories", Memories, "light", "slideX", "See Our Photos →", "← Previous"],
  ["gallery", "Photo Gallery", Gallery, "dark", "zoom", "Play Our Songs →", "← Back"],
  ["songs", "Our Songs", Songs, "dark", "clip", "Next Surprise →", "← Previous"],
  ["gifts", "Surprise Gifts", Gifts, "blush", "rise", "Send Some Love →", "← Back"],
  ["hug", "Hugs & Kisses", Hug, "light", "blur", "Let's See What's Next →", "← Previous"],
  ["secret", "Secret Message", Secret, "dark", "blur", "To The Final Surprise →", "← Back"],
  ["final", "The Finale", Final, "dark", "clip", "", "← Previous"]
];
const e = [.2, .7, .2, 1];
const V = {
  fade: { i: { opacity: 0 }, a: { opacity: 1, transition: { duration: 1 } }, x: { opacity: 0 } },
  zoom: { i: { opacity: 0, scale: .9 }, a: { opacity: 1, scale: 1, transition: { duration: .9, ease: e } }, x: { opacity: 0, scale: 1.08 } },
  slideX: { i: (d) => ({ opacity: 0, x: d * 120 }), a: { opacity: 1, x: 0, transition: { duration: .9, ease: e } }, x: (d) => ({ opacity: 0, x: d * -120 }) },
  slideY: { i: (d) => ({ opacity: 0, y: d * 100 }), a: { opacity: 1, y: 0, transition: { duration: .9, ease: e } }, x: (d) => ({ opacity: 0, y: d * -80 }) },
  veil: { i: { opacity: 0, filter: "blur(18px)", scale: 1.04 }, a: { opacity: 1, filter: "blur(0px)", scale: 1, transition: { duration: 1.1 } }, x: { opacity: 0, filter: "blur(18px)" } },
  flip: { i: { opacity: 0, rotateX: -16, y: 70, transformPerspective: 1200 }, a: { opacity: 1, rotateX: 0, y: 0, transition: { duration: .9, ease: e } }, x: { opacity: 0, rotateX: 12 } },
  clip: { i: { clipPath: "circle(0% at 50% 55%)" }, a: { clipPath: "circle(150% at 50% 55%)", transition: { duration: 1.3, ease: e } }, x: { opacity: 0 } },
  rise: { i: { opacity: 0, y: 80, scale: .96 }, a: { opacity: 1, y: 0, scale: 1, transition: { duration: .9, ease: e } }, x: { opacity: 0, y: -60 } },
  blur: { i: { opacity: 0, filter: "blur(26px)", scale: 1.1 }, a: { opacity: 1, filter: "blur(0px)", scale: 1, transition: { duration: 1 } }, x: { opacity: 0, filter: "blur(20px)" } }
};
// What must be done before "Next" unlocks, so no key moment is skipped.
const GATES = {
  letter: [(p) => p.letter, () => "Tap the envelope to open your letter ✉️"],
  reasons: [(p) => p.reasons.length >= 3, (p) => `Discover 3 reasons to continue ♡ (${Math.min(p.reasons.length, 3)}/3)`],
  gallery: [(p) => p.gallery, () => "Tap a photo to open it 📷"],
  gifts: [(p) => p.gifts.length >= CONFIG.gifts.length, (p) => `Open all your gifts 🎁 (${p.gifts.length}/${CONFIG.gifts.length})`],
  hug: [(p) => p.hug > 0 && p.kiss > 0, () => "Send a hug and a kiss to continue 💞"],
  secret: [(p) => p.secret, () => "Unlock the secret message to continue 🔐"]
};

export default function App() {
  const [idx, setIdx] = useState(0), [reached, setReached] = useState(0), [dir, setDir] = useState(1), [menu, setMenu] = useState(false), [top, setTop] = useState(false);
  const [prog, setProg] = useState({ letter: false, reasons: [], gallery: false, gifts: [], hug: 0, kiss: 0, secret: false });
  const upd = useCallback((p) => setProg((s) => ({ ...s, ...(typeof p === "function" ? p(s) : p) })), []);
  const audio = useAudio(CONFIG.songs);
  const { scrollYProgress } = useScroll(), bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [id, label, Page, theme, tx, nextLabel, backLabel] = PAGES[idx];
  const gate = GATES[id], ok = !gate || gate[0](prog), last = idx === PAGES.length - 1;

  const progRef = useLatest(prog), idxRef = useLatest(idx);
  const go = useCallback((i, force) => {
    const cur = idxRef.current, g = GATES[PAGES[cur][0]];
    if (i < 0 || i >= PAGES.length || i === cur || (!force && i > cur && g && !g[0](progRef.current))) return;
    setDir(i > cur ? 1 : -1); setReached((r) => Math.max(r, i)); setMenu(false); setIdx(i); idxRef.current = i;
  }, [idxRef, progRef]);
  useEffect(() => { const f = () => setTop(scrollY > 600); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { const k = (ev) => ev.key === "Escape" && setMenu(false); addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, []);
  // Midnight reveal: when the countdown crosses zero during a visit, jump to the finale.
  useEffect(() => {
    const t0 = new Date(CONFIG.birthday).getTime(); if (Date.now() >= t0) return;
    const t = setInterval(() => { if (Date.now() >= t0) { clearInterval(t); fireworks(6); burst(innerWidth / 2, innerHeight / 2, "confetti", 120); setReached(PAGES.length - 1); go(PAGES.length - 1, true); } }, 1000);
    return () => clearInterval(t);
  }, [go]);

  return (
    <div className="grain" data-theme={theme}>
      <motion.div className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-[var(--ac)]" style={{ scaleX: bar }} />
      <FxCanvas /><Ambient />
      {idx > 0 && (
        <header className="fixed inset-x-0 top-0 z-[50] flex items-center justify-between px-5 py-4 text-[var(--fg)] md:px-8" data-theme={theme}>
          <button onClick={() => go(0)} className="font-script text-3xl" aria-label="Back to the beginning">Alex ♡</button>
          <div className="flex items-center gap-1">
            <button onClick={audio.toggle} aria-label={audio.playing ? "Pause music" : "Play music"} className="relative grid h-11 w-11 place-items-center rounded-full">
              <Music size={19} />{audio.playing && <span className="absolute inset-1 animate-ping rounded-full border border-[var(--ac)]" />}
            </button>
            <button onClick={() => setMenu(true)} aria-label="Open menu" className="grid h-11 w-11 place-items-center rounded-full"><Menu size={20} /></button>
          </div>
        </header>)}

      <AnimatePresence mode="wait" custom={dir} onExitComplete={() => scrollTo(0, 0)}>
        <motion.main key={id} data-theme={theme} className="stage" variants={V[tx]} custom={dir} initial="i" animate="a" exit="x">
          <Page go={go} prog={prog} upd={upd} audio={audio} />
        </motion.main>
      </AnimatePresence>

      {idx > 0 && (
        <nav className="fixed inset-x-0 bottom-0 z-[50] px-4 pb-4 pt-6 text-[var(--fg)] md:px-8" data-theme={theme} aria-label="Story navigation"
          style={{ background: "linear-gradient(to top,var(--bg) 35%,transparent)" }}>
          <p className="mb-2 h-5 text-center font-script text-2xl leading-none text-[var(--ac)]" aria-live="polite">{ok ? "" : gate[1](prog)}</p>
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
            <Btn ghost onClick={() => go(idx - 1)} className="order-1 !px-5">{backLabel}</Btn>
            <div className="order-3 flex w-full flex-col items-center gap-2 md:order-2 md:w-auto md:min-w-[260px]">
              <p className="font-serif text-xl italic tracking-widest">{pad(idx + 1)} <span className="text-[var(--mut)]">/ {PAGES.length}</span></p>
              <div className="flex gap-1.5">{PAGES.map((p, i) => <i key={p[0]} className={`h-1.5 rounded-full transition-all duration-700 ${i === idx ? "w-6 bg-[var(--ac)] shadow-[0_0_12px_var(--ac)]" : i < idx ? "w-1.5 bg-[var(--ac)]/70" : "w-1.5 bg-[var(--line)]"}`} />)}</div>
            </div>
            {last ? <span className="order-2 md:order-3" /> : <Btn onClick={() => go(idx + 1)} disabled={!ok} className="order-2 md:order-3">{nextLabel}</Btn>}
          </div>
        </nav>)}

      <AnimatePresence>{top && !menu && <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} onClick={() => scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className="fixed bottom-36 right-4 z-[50] grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] bg-[var(--bg)]/80 text-[var(--fg)] backdrop-blur md:bottom-28" data-theme={theme}><ArrowUp size={18} /></motion.button>}</AnimatePresence>

      <AnimatePresence>{menu && (
        <motion.div className="fixed inset-0 z-[90] overflow-y-auto bg-[#2b0b16]/95 px-8 py-16 text-[#f7ebdd] backdrop-blur-xl" data-theme="dark" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-label="Menu">
          <button className="absolute right-5 top-5 grid h-11 w-11 place-items-center" onClick={() => setMenu(false)} aria-label="Close menu"><X /></button>
          <ul className="mx-auto max-w-xl">{PAGES.map((p, i) => (
            <motion.li key={p[0]} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .04 }}>
              <button disabled={i > reached} onClick={() => go(i)} className="flex w-full items-baseline gap-5 border-b border-white/10 py-3 text-left font-serif text-3xl italic disabled:opacity-30 md:text-4xl"><span className="text-sm not-italic tracking-widest text-[#e0a99a]">{pad(i + 1)}</span>{p[1]}</button>
            </motion.li>))}</ul>
        </motion.div>)}</AnimatePresence>
    </div>
  );
}
// Keeps the latest value readable inside stable callbacks.
function useLatest(v) { const r = useRef(v); r.current = v; return r; }
