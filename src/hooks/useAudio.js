import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "../lib/util.js";
// One shared <audio>. Never autoplays: playback only starts from a user click.
export default function useAudio(tracks) {
  const el = useRef(null), want = useRef(false);
  const [i, setI] = useState(0), [playing, setPlaying] = useState(false), [t, setT] = useState(0), [d, setD] = useState(0), [vol, setVol] = useState(.7), [err, setErr] = useState("");
  const next = useCallback(() => setI((x) => (x + 1) % tracks.length), [tracks.length]);
  useEffect(() => {
    const a = (el.current = new Audio()); a.volume = .7;
    a.onplay = () => setPlaying(true); a.onpause = () => setPlaying(false);
    a.ontimeupdate = () => setT(a.currentTime); a.onloadedmetadata = () => setD(a.duration);
    a.onended = () => { want.current = true; next(); };
    a.onerror = () => setErr("This song file could not be played. Check assets/music/ (see README).");
    return () => { a.pause(); a.src = ""; };
  }, [next]);
  useEffect(() => { const a = el.current; setErr(""); setT(0); a.src = asset(tracks[i].src); if (want.current) a.play().catch(() => {}); }, [i, tracks]);
  const toggle = () => { const a = el.current; want.current = a.paused; a.paused ? a.play().catch(() => setErr("Tap play again to start the music.")) : a.pause(); };
  const jump = (n) => { want.current = want.current || playing; setI((n + tracks.length) % tracks.length); };
  const seek = (r) => { if (el.current.duration) el.current.currentTime = r * el.current.duration; };
  const volume = (v) => { el.current.volume = v; setVol(v); };
  return { i, track: tracks[i], tracks, playing, t, d, vol, err, toggle, next: () => jump(i + 1), prev: () => jump(i - 1), select: (n) => { want.current = true; setI(n); }, seek, volume };
}
