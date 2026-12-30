"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Background() {
  const c = useRef<HTMLCanvasElement>(null), glow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = c.current!, g = el.getContext("2d")!;
    let drops: number[] = [];
    const size = () => { el.width = innerWidth; el.height = innerHeight; drops = Array.from({ length: Math.ceil(innerWidth / 18) }, () => Math.random() * 60); };
    const draw = () => {
      g.fillStyle = "#05050522"; g.fillRect(0, 0, el.width, el.height);
      g.fillStyle = "#39ff88"; g.font = "14px monospace";
      drops.forEach((y, i) => { g.fillText(Math.random() > 0.5 ? "1" : "0", i * 18, y * 18); drops[i] = y * 18 > el.height && Math.random() > 0.97 ? 0 : y + 1; });
    };
    const move = (e: PointerEvent) => { glow.current!.style.transform = `translate(${e.clientX - 200}px,${e.clientY - 200}px)`; };
    size(); addEventListener("resize", size); addEventListener("pointermove", move);
    const t = still() ? 0 : window.setInterval(draw, 70);
    return () => { clearInterval(t); removeEventListener("resize", size); removeEventListener("pointermove", move); };
  }, []);
  return <div aria-hidden className="fixed inset-0 -z-10 pointer-events-none">
    <canvas ref={c} className="opacity-15" />
    <div ref={glow} className="absolute top-0 left-0 size-[400px] rounded-full bg-[radial-gradient(circle,#39ff8818,transparent_65%)]" />
  </div>;
}

export function Boot() {
  const [on, setOn] = useState(true);
  useEffect(() => { const t = setTimeout(() => setOn(false), still() ? 0 : 1800); return () => clearTimeout(t); }, []);
  return <AnimatePresence>{on && <motion.button exit={{ opacity: 0 }} onClick={() => setOn(false)} className="mono fixed inset-0 z-50 bg-[#050505] text-[#39ff88] grid place-content-center text-left">
    {["> ghost_protocol --boot", "[ok] loading sensors", "[ok] correlating events", "[ok] access granted"].map((l, i) =>
      <motion.span key={l} className="block" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.35 }}>{l}</motion.span>)}
    <span className="mt-4 text-xs text-gray-500">click to skip</span>
  </motion.button>}</AnimatePresence>;
}

export function Typing({ words }: { words: string[] }) {
  const [n, setN] = useState(0);
  useEffect(() => { const t = setInterval(() => setN(v => v + 1), 90); return () => clearInterval(t); }, []);
  const w = words[Math.floor(n / 35) % words.length];
  return <span className="mono text-[#3aa0ff]">&gt; {w.slice(0, n % 35)}<span className="animate-pulse">▍</span></span>;
}

export const Reveal = ({ children }: { children: React.ReactNode }) =>
  <MotionConfig reducedMotion="user"><motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>{children}</motion.div></MotionConfig>;

/* Pointer effects: magnetic pull or 3D tilt */
export function Move({ children, tilt, className = "" }: { children: React.ReactNode; tilt?: boolean; className?: string }) {
  return <div className={className}
    onPointerMove={e => { if (still() || e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      e.currentTarget.style.transform = tilt ? `perspective(800px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)` : `translate(${x * 10}px,${y * 8}px)`; }}
    onPointerLeave={e => { e.currentTarget.style.transform = ""; }}
    style={{ transition: "transform .15s" }}>{children}</div>;
}
