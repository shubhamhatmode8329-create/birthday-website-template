import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CONFIG } from "../data/content.js";
import { Head } from "../components/UI.jsx";
import { asset, clean, pad } from "../lib/util.js";

function Memory({ m, i }) {
  const [date, title, text, photo] = m, ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);
  return (
    <article ref={ref} className={`mx-auto mb-32 grid max-w-6xl items-center gap-8 px-6 md:grid-cols-12 md:gap-12 ${i % 2 ? "md:[&>figure]:order-2" : ""}`}>
      <motion.figure className={`relative aspect-[4/5] overflow-hidden rounded-t-[10rem] md:col-span-6 ${i % 2 ? "md:col-start-7" : ""}`} initial={{ clipPath: "inset(100% 0 0 0)" }} whileInView={{ clipPath: "inset(0% 0 0 0)" }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1.5, ease: [.2, .7, .2, 1] }}>
        <motion.img src={asset(photo)} alt={title} loading="lazy" className="absolute inset-0 h-[120%] w-full object-cover" style={{ y, top: "-10%" }} />
      </motion.figure>
      <div className={`md:col-span-5 ${i % 2 ? "md:col-start-1 md:row-start-1 md:text-right" : "md:col-start-8"}`}>
        <p className="font-serif text-8xl font-light italic text-[var(--ac)]">{pad(i + 1)}</p>
        {clean(date) && <p className="eyebrow mt-2">{clean(date)}</p>}
        <h3 className="mt-4 font-serif text-4xl italic">{title}</h3>
        <p className="mt-4 font-serif text-2xl leading-relaxed text-[var(--mut)]">{text}</p>
      </div>
    </article>
  );
}
export default function Memories() {
  return (<section className="pb-32"><Head n="06" eyebrow="Our Beautiful Memories">Moments we <em>kept</em></Head><div className="mt-24">{CONFIG.memories.map((m, i) => <Memory key={i} m={m} i={i} />)}</div></section>);
}
