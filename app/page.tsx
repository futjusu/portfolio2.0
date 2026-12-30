import { Download, Mail } from "lucide-react";
import { existsSync } from "fs";
import { site } from "@/config";
import { Background, Boot, Typing, Reveal, Move } from "@/components/fx";
import Terminal from "@/components/terminal";

const Cv = () => <Move><a className="btn" href="/cv.pdf" download><Download size={16} />Download CV</a></Move>;

export default function Page() {
  const photo = existsSync("public/photo.png");
  return <>
    <Boot /><Background />
    <nav aria-label="Main" className="mono sticky top-0 z-30 flex flex-wrap justify-center gap-4 bg-[#050505e6] p-3 text-sm">
      {["about", "experience", "skills", "projects", "certifications", "terminal", "contact"].map(s => <a key={s} href={`#${s}`} className="hover:text-[#39ff88]">{s}</a>)}
    </nav>
    <main>
      <section className="min-h-[85vh] flex flex-col justify-center items-start gap-6">
        <p className="mono text-[#39ff88]">{site.name.toUpperCase()} / {site.role.toUpperCase()}</p>
        <h1 className="glitch auto text-4xl md:text-7xl font-black text-white leading-tight max-w-4xl">SECURING THE DIGITAL WORLD, ONE THREAT AT A TIME.</h1>
        <Typing words={site.interests} />
        <div className="flex flex-wrap gap-4"><Move><a className="btn" href="#projects">View projects</a></Move><Cv /></div>
      </section>
      <section id="about"><Reveal><h2 className="glitch">About me</h2>
        <div className="grid md:grid-cols-[2fr_1fr] gap-8">
          <div className="space-y-4"><p className="text-lg">{site.about}</p><p>{site.education}</p><p>{site.languages}</p><p className="text-[#39ff88]">{site.interests.join(", ")}</p></div>
          <Move tilt><div className="card text-center">
            {photo && <img src="/photo.png" alt={site.name} className="mx-auto mb-4 size-40 rounded-full object-cover" />}
            <p className="text-white font-bold">{site.name}</p><p className="mono text-sm">{site.role}</p>
          </div></Move>
        </div></Reveal></section>
      <section id="experience"><Reveal><h2 className="glitch">Experience</h2>
        {site.experience.map(e => <details key={e.org + e.dates} open className="border-l-2 border-[#39ff88] pl-6">
          <summary className="cursor-pointer text-xl text-white">{e.title}, {e.org}</summary>
          <p className="mono text-sm text-[#3aa0ff] my-2">{e.dates}</p>
          <ul className="list-disc pl-5 space-y-2">{e.points.map(p => <li key={p}>{p}</li>)}</ul>
        </details>)}</Reveal></section>
      <section id="skills"><Reveal><h2 className="glitch">Technical skills</h2>
        <div className="grid sm:grid-cols-2 gap-4">{Object.entries(site.skills).map(([k, v]) => <div key={k} className="card">
          <h3 className="text-white font-semibold mb-3">{k}</h3>
          <ul className="flex flex-wrap gap-2">{v.map(s => <li key={s} className="mono text-xs border border-[#2a3a30] px-2 py-1">{s}</li>)}</ul>
        </div>)}</div></Reveal></section>
      <section id="projects"><Reveal><h2 className="glitch">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">{site.projects.map(p => <Move tilt key={p.name}><article className="card h-full space-y-3">
          {p.image && <img src={p.image} alt={`${p.name} screenshot`} />}
          <h3 className="text-xl text-white">{p.name}</h3><p>{p.text}</p><p><strong>Objective:</strong> {p.goal}</p>
          <p className="mono text-xs text-[#39ff88]">{p.tech.join(" / ")}</p>
          {p.repo && <a className="underline" href={p.repo}>GitHub repository</a>}
        </article></Move>)}</div></Reveal></section>
      <section id="certifications"><Reveal><h2 className="glitch">Certifications</h2>
        <ul className="grid sm:grid-cols-2 gap-4">{site.certifications.map(c => <li key={c} className="card mono text-sm">{c}</li>)}</ul></Reveal></section>
      <section id="terminal"><h2 className="glitch">Terminal</h2><Terminal /></section>
      <section id="contact"><Reveal><h2 className="glitch">Contact</h2>
        <div className="flex flex-wrap gap-4">
          <Move><a className="btn" href={`mailto:${site.email}`}><Mail size={16} />Email me</a></Move>
          {site.linkedin && <a className="btn" href={site.linkedin}>LinkedIn</a>}
          {site.github && <a className="btn" href={site.github}>GitHub</a>}
          <Cv />
        </div></Reveal></section>
    </main>
  </>;
}
