import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CONFIG } from "../data/content.js";
import { Head } from "../components/UI.jsx";
import { clean, pad } from "../lib/util.js";

export default function Story() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 60%"] });
  const grow = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section className="pb-48">
      <Head n="03" eyebrow="Our Love Story">Where it <em>began</em></Head>
      <div ref={ref} className="relative mx-auto mt-24 max-w-4xl px-6">
        <div className="absolute bottom-0 left-[1.65rem] top-0 w-px bg-[var(--line)] md:left-1/2" />
        <motion.div className="absolute left-[1.65rem] top-0 h-full w-px origin-top bg-[var(--ac)] md:left-1/2" style={{ scaleY: grow }} />
        {CONFIG.story.map(([date, title, text], i) => (
          <motion.article key={i} className={`relative mb-24 pl-14 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-14" : "md:pr-14 md:text-right"}`}
            initial={{ opacity: 0, x: i % 2 ? 60 : -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1, ease: [.2, .7, .2, 1] }}>
            <span className={`absolute top-3 left-[1.65rem] h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--ac)] ring-8 ring-[var(--bg)] md:left-auto ${i % 2 ? "md:-left-[0.1px] md:-translate-x-1/2" : "md:-right-[0.1px] md:translate-x-1/2"}`} />
            <p className="eyebrow">{pad(i + 1)} · {clean(date)}</p>
            <h3 className="mt-3 font-serif text-4xl italic leading-tight md:text-5xl">{title}</h3>
            <p className="mt-4 font-serif text-xl leading-relaxed text-[var(--mut)]">{text}</p>
          </motion.article>))}
      </div>
    </section>
  );
}
