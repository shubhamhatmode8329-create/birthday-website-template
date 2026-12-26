import { Pause, Play, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { motion } from "framer-motion";
import { Head } from "../components/UI.jsx";
import { CONFIG } from "../data/content.js";
import { asset, pad } from "../lib/util.js";

const mmss = (s) => (isFinite(s) && s > 0 ? `${s / 60 | 0}:${pad(s % 60 | 0)}` : "0:00");
export default function Songs({ audio: a }) {
  return (
    <section className="pb-40">
      <Head n="08" eyebrow="Our Special Songs">The <em>soundtrack</em> of us</Head>
      <div className="mx-auto mt-16 grid max-w-5xl items-center gap-14 px-6 md:grid-cols-2">
        <div className="relative mx-auto aspect-square w-[min(78vw,380px)]">
          <div className="vinyl absolute inset-0 rounded-full shadow-[0_50px_100px_-30px_#000]" style={{ animation: "spin 7s linear infinite", animationPlayState: a.playing ? "running" : "paused" }}>
            <img src={asset(CONFIG.photos[0].src)} alt="" className="absolute left-1/2 top-1/2 h-[38%] w-[38%] -translate-x-1/2 -translate-y-1/2 rounded-full object-cover ring-4 ring-[#5a1428]" />
            <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2b0b16]" />
          </div>
          <motion.div className="absolute -right-4 -top-2 h-32 w-3 origin-top rounded bg-gradient-to-b from-[#d8b98a] to-[#8a6a45]" animate={{ rotate: a.playing ? 24 : 4 }} transition={{ type: "spring", stiffness: 60 }} />
        </div>
        <div>
          <p className="eyebrow">Track {pad(a.i + 1)} / {pad(a.tracks.length)}</p>
          <h3 className="mt-3 font-serif text-5xl italic md:text-6xl">{a.track.title}</h3>
          <p className="mt-1 font-script text-3xl text-[var(--ac)]">{a.track.artist}</p>
          <div className="mt-6 flex h-8 items-end gap-1" aria-hidden>{Array.from({ length: 18 }, (_, k) => <i key={k} className="w-1 rounded bg-[var(--ac)]" style={{ height: "10%", animation: `bar ${.7 + (k % 5) * .15}s ease-in-out ${k * .05}s infinite`, animationPlayState: a.playing ? "running" : "paused" }} />)}</div>
          <input type="range" min="0" max="1000" value={a.d ? a.t / a.d * 1000 : 0} onChange={(e) => a.seek(e.target.value / 1000)} aria-label="Seek" className="mt-5 w-full accent-[var(--ac)]" />
          <div className="flex justify-between text-xs tracking-widest text-[var(--mut)]"><span>{mmss(a.t)}</span><span>{mmss(a.d)}</span></div>
          <div className="mt-4 flex items-center gap-4">
            <button onClick={a.prev} aria-label="Previous song" className="p-2"><SkipBack /></button>
            <button onClick={a.toggle} aria-label={a.playing ? "Pause" : "Play"} className="grid h-16 w-16 place-items-center rounded-full bg-[var(--fg)] text-[var(--bg)]">{a.playing ? <Pause /> : <Play className="ml-1" />}</button>
            <button onClick={a.next} aria-label="Next song" className="p-2"><SkipForward /></button>
            <Volume2 size={18} className="ml-auto text-[var(--mut)]" /><input type="range" min="0" max="1" step=".05" value={a.vol} onChange={(e) => a.volume(+e.target.value)} aria-label="Volume" className="w-24 accent-[var(--ac)]" />
          </div>
          {a.err && <p className="mt-4 text-sm text-[var(--ac)]">{a.err}</p>}
          <ul className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {a.tracks.map((s, k) => <li key={k}><button onClick={() => a.select(k)} className={`flex w-full justify-between py-3 text-left font-serif text-xl ${k === a.i ? "text-[var(--ac)] italic" : ""}`}><span>{pad(k + 1)} · {s.title}</span><span className="text-sm not-italic text-[var(--mut)]">{s.artist}</span></button></li>)}
          </ul>
          {a.track.lyrics && <details className="mt-4"><summary className="eyebrow cursor-pointer">Lyrics</summary><p className="mt-3 whitespace-pre-wrap font-serif text-xl italic text-[var(--mut)]">{a.track.lyrics}</p></details>}
        </div>
      </div>
    </section>
  );
}
