import { AnimatePresence, motion } from "framer-motion";
import { CONFIG } from "../data/content.js";
import { Head } from "../components/UI.jsx";
import { burst } from "../lib/fx.js";
import { asset } from "../lib/util.js";

const TONES = ["#b76e79", "#8c2f3f", "#c99a6b", "#a14a5c"];
function Box({ g, i, open, onOpen }) {
  const tone = TONES[i % 4];
  return (
    <motion.div className="relative rounded-3xl border border-[var(--line)] bg-[var(--bg2)]/60 p-6 backdrop-blur" initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .12, duration: .9 }}>
      <button onClick={onOpen} disabled={open} aria-label={`Open gift: ${g.title}`} className="relative mx-auto block h-32 w-40" style={{ perspective: 600 }}>
        <motion.div className="absolute bottom-0 h-20 w-full rounded-b-lg" style={{ background: tone }} animate={open ? {} : { y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 2.4, delay: i * .3 }}>
          <i className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-[#f6e3c4]/90" />
        </motion.div>
        <motion.div className="absolute top-[34px] h-9 w-[108%] -left-[4%] origin-bottom-left rounded-md" style={{ background: tone, filter: "brightness(1.1)" }} animate={open ? { y: -46, rotate: -24, x: -16, opacity: .95 } : { y: 0, rotate: 0 }} transition={{ type: "spring", stiffness: 90, damping: 11 }}>
          <i className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-[#f6e3c4]" />
          <i className="absolute -top-4 left-1/2 h-6 w-10 -translate-x-1/2 rounded-full border-4 border-[#f6e3c4]" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div key="c" className="overflow-hidden text-center" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} transition={{ duration: .9, delay: .35 }}>
            <p className="mt-6 text-3xl">{g.icon}</p><h3 className="font-script text-4xl text-[var(--ac)]">{g.title}</h3>
            <p className="mt-2 font-serif text-xl leading-relaxed">{g.text}</p>
            {g.photo && <img src={asset(g.photo)} alt="" loading="lazy" className="mx-auto mt-5 max-h-72 rounded-2xl object-cover" />}
          </motion.div>
        ) : <p className="mt-8 text-center eyebrow">Tap to open</p>}
      </AnimatePresence>
    </motion.div>
  );
}
export default function Gifts({ prog, upd }) {
  const open = (i, e) => { const r = e.currentTarget.getBoundingClientRect(); burst(r.x + r.width / 2, r.y + 30, "confetti", 70); upd((p) => ({ gifts: [...new Set([...p.gifts, i])] })); };
  return (
    <section className="pb-44">
      <Head n="09" eyebrow="Surprise Gifts">Little <em>surprises</em>, wrapped</Head>
      <div className="mx-auto mt-16 grid max-w-5xl items-start gap-6 px-6 md:grid-cols-2">
        {CONFIG.gifts.map((g, i) => <Box key={i} g={g} i={i} open={prog.gifts.includes(i)} onOpen={(e) => open(i, e)} />)}
      </div>
    </section>
  );
}
