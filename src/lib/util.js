export const asset = (p) => import.meta.env.BASE_URL + p;
export const clean = (s) => String(s).replace(/^\[|\]$/g, "").trim();   // "[26 OCT 2029]" -> "26 OCT 2029"
export const pad = (n) => String(n).padStart(2, "0");
