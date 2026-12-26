// Tiny canvas particle engine: confetti, hearts, petals, sparkles, fireworks.
let ctx, canvas, parts = [], raf = 0;
const EMO = { heart: "💗", petal: "🌸", spark: "✨" };
const COL = ["#e8c9a0", "#d9a1a1", "#b76e79", "#f4d6d3", "#fff3e0", "#a14a5c"];
export const attach = (c) => { canvas = c; ctx = c.getContext("2d"); };
export function burst(x, y, type = "confetti", n = 60) {
  if (!ctx) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) n = Math.min(n, 5);
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.283, v = 2 + Math.random() * (type === "fire" ? 7 : 5);
    parts.push({ x, y, t: type, vx: Math.cos(a) * v * (type === "petal" ? .4 : 1), life: (type === "petal" ? 170 : 80) + Math.random() * 40,
      vy: type === "petal" ? 1 + Math.random() * 1.5 : Math.sin(a) * v - (type === "heart" ? 3.5 : 0), g: type === "fire" ? .05 : type === "petal" ? .02 : .12,
      c: type === "fire" ? `hsl(${Math.random() * 360},90%,68%)` : COL[Math.random() * COL.length | 0] });
  }
  if (!raf) loop();
}
function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  parts = parts.filter((p) => p.life-- > 0);
  for (const p of parts) {
    p.x += p.vx; p.y += p.vy; p.vy += p.g; ctx.globalAlpha = Math.min(1, p.life / 30); ctx.fillStyle = p.c;
    if (EMO[p.t]) { ctx.font = "20px serif"; ctx.fillText(EMO[p.t], p.x, p.y); } else ctx.fillRect(p.x, p.y, p.t === "fire" ? 3 : 7, p.t === "fire" ? 3 : 4);
  }
  raf = parts.length ? requestAnimationFrame(loop) : 0;
}
export const fireworks = (rounds = 8) => { let k = 0; const t = setInterval(() => { burst(innerWidth * (.15 + Math.random() * .7), innerHeight * (.12 + Math.random() * .4), "fire", 80); if (++k >= rounds) clearInterval(t); }, 480); };
