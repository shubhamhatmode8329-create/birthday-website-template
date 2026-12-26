import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Lock, Unlock } from "lucide-react";
import { CONFIG } from "../data/content.js";
import { Btn, Head, Words } from "../components/UI.jsx";
import { burst } from "../lib/fx.js";

export default function Secret({ prog, upd }) {
  const [val, setVal] = useState(""), [bad, setBad] = useState(0), was = useRef(prog.secret);
  // The message is only rendered after a correct unlock.
  const submit = () => { if (val.trim().toLowerCase() === CONFIG.password.toLowerCase()) { upd({ secret: true }); burst(innerWidth / 2, innerHeight / 2, "heart", 40); burst(innerWidth / 2, innerHeight / 2, "spark", 40); } else setBad((b) => b + 1); };
  return (
    <section className="pb-44 text-center">
      <Head n="11" eyebrow="Secret Message">A <em>whisper</em> for you</Head>
      <div className="mx-auto mt-16 max-w-2xl px-6">
        {!prog.secret ? (
          <motion.div key={bad} animate={bad ? { x: [0, -12, 12, -8, 8, 0] } : {}} transition={{ duration: .5 }}>
            <Lock className="mx-auto text-[var(--ac)]" size={36} strokeWidth={1.2} />
            <p className="mt-6 font-script text-4xl text-[var(--ac)] md:text-5xl">{CONFIG.secretQuestion}</p>
            <input value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); submit(); } }} type="password" autoComplete="off" aria-label="Secret word" placeholder="· · · · ·"
              className="mt-10 w-full border-0 border-b border-[var(--line)] bg-transparent py-4 text-center font-serif text-3xl italic tracking-[.3em] text-[var(--fg)] outline-none placeholder:text-[var(--mut)]/50 focus:border-[var(--ac)]" />
            <div className="mt-8"><Btn onClick={submit}>Unlock</Btn></div>
            <p className="mt-5 h-6 text-sm text-[var(--ac)]">{bad ? "Not quite… try again 💭" : ""}</p>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, scale: .9, filter: "blur(18px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} transition={{ duration: 1.4 }}>
            <Unlock className="mx-auto text-[var(--ac)]" size={36} strokeWidth={1.2} />
            <Words text={CONFIG.secretMessage} delay={was.current ? 0 : 1} step={was.current ? 0 : .07} className="mt-8 font-serif text-2xl italic leading-relaxed md:text-3xl" />
          </motion.div>)}
      </div>
    </section>
  );
}
