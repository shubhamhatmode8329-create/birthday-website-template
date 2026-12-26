import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONFIG } from "../data/content.js";
import { Btn, Head } from "../components/UI.jsx";
import { burst } from "../lib/fx.js";

const pick = (a) => a[Math.random() * a.length | 0];
export default function Hug({ prog, upd }) {
  const [msg, setMsg] = useState(null), [k, setK] = useState(0);
  const send = (kind, e) => {
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.x + r.width / 2, r.y, "heart", kind === "hug" ? 18 : 12); burst(innerWidth / 2, innerHeight * .35, kind === "hug" ? "petal" : "spark", 12);
    setMsg({ t: pick(kind === "hug" ? CONFIG.hugMessages : CONFIG.kissMessages), kind }); setK((x) => x + 1); upd((p) => ({ [kind]: p[kind] + 1 }));
  };
  return (
    <section className="pb-44 text-center">
      <Head n="10" eyebrow="Virtual Hug & Kisses">Come <em>closer</em></Head>
      <div className="relative mx-auto mt-14 grid h-72 w-72 place-items-center">
        <motion.svg key={k} viewBox="0 0 100 90" className="h-full w-full text-[var(--ac)] drop-shadow-[0_20px_40px_var(--ac)]" initial={{ scale: k ? 1.35 : 1 }} animate={{ scale: [1, 1.07, 1] }} transition={{ duration: k ? .6 : 2, repeat: k ? 0 : Infinity }}>
          <path fill="currentColor" d="M50 85C20 62 4 46 4 28 4 14 15 5 28 5c9 0 17 5 22 13C55 10 63 5 72 5c13 0 24 9 24 23 0 18-16 34-46 57z" />
        </motion.svg>
        <motion.span key={"e" + k} className="absolute text-6xl" initial={{ scale: .3, rotate: -20, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ type: "spring" }}>{msg ? (msg.kind === "hug" ? "🤗" : "😘") : "🧸"}</motion.span>
      </div>
      <div className="mt-6 grid h-20 place-items-center px-6"><AnimatePresence mode="wait"><motion.p key={msg?.t || "i"} className="font-script text-4xl md:text-5xl" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}>{msg?.t || "Tap a button, sweetheart"}</motion.p></AnimatePresence></div>
      <div className="mt-8 flex flex-wrap justify-center gap-4"><Btn onClick={(e) => send("hug", e)}>Send a Hug 🤗</Btn><Btn ghost onClick={(e) => send("kiss", e)}>Send a Kiss 😘</Btn></div>
      <p className="eyebrow mt-8">Hugs {prog.hug} · Kisses {prog.kiss}</p>
    </section>
  );
}
