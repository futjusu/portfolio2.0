"use client";
import { useRef, useState } from "react";
import { site } from "@/config";
const cmds: Record<string, () => string> = {
  help: () => "help, whoami, skills, experience, projects, contact, clear",
  whoami: () => `${site.name}, ${site.role}\n${site.about}`,
  skills: () => Object.entries(site.skills).map(([k, v]) => `${k}: ${v.join(", ")}`).join("\n"),
  experience: () => site.experience.map(e => `${e.title} @ ${e.org} (${e.dates})\n- ${e.points.join("\n- ")}`).join("\n"),
  projects: () => site.projects.map(p => `${p.name}: ${p.text}`).join("\n"),
  contact: () => [site.email, site.linkedin, site.github].filter(Boolean).join("\n"),
};
export default function Terminal() {
  const [log, setLog] = useState(["Type 'help' and press Enter."]);
  const [v, setV] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const run = () => {
    const c = v.trim().toLowerCase(); setV("");
    if (c === "clear") return setLog([]);
    setLog(l => [...l, `$ ${c}`, Object.hasOwn(cmds, c) ? cmds[c]() : `command not found: ${c}`]);
    setTimeout(() => box.current?.scrollTo(0, box.current.scrollHeight));
  };
  return <div ref={box} className="card mono text-sm h-72 !overflow-y-auto">
    <div aria-live="polite">{log.map((l, i) => <p key={i} className="whitespace-pre-wrap mb-1">{l}</p>)}</div>
    <label className="flex gap-2 text-[#39ff88]">$<input aria-label="Terminal command" value={v} onChange={e => setV(e.target.value)} onKeyDown={e => e.key === "Enter" && run()} className="bg-transparent flex-1 min-w-0 outline-none" autoCapitalize="off" spellCheck={false} /></label>
  </div>;
}
