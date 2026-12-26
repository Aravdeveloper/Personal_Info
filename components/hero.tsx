"use client";
import { ArrowRight, Download } from "lucide-react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { highlight } from "@/components/code-tabs";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { profile, roles } from "@/content/profile";
import { projects } from "@/content/projects";
import { asset } from "@/lib/site";

type Lang = Parameters<typeof highlight>[1];
type Scene = { title: string; text: string; link: string; linkText: string; hue: string; ground: string; file: string; lang: Lang; code: string; output: ReactNode };

/* Each scene is typed by the reader's scroll, then "runs" and shows its output. */
const scenes: Scene[] = [
  {
    title: "First, a .NET API", text: "Most of my work starts here: C# services with clear contracts and business rules that are easy to test.",
    link: "/expertise/#backend", linkText: "Backend engineering", hue: "violet", ground: "#ebe6ff", file: "Program.cs", lang: "csharp",
    code: `var app = WebApplication.Create(args);

app.MapGet("/engineer", () => new
{
    Name  = "Aravindaswamy A.",
    Role  = "Full-Stack .NET Engineer",
    Since = 2020,
    City  = "Bangalore"
});

app.Run();`,
    output: <><p className="text-ok">GET /engineer 200 OK</p><p>{`{ "name": "Aravindaswamy A.", "since": 2020 }`}</p></>,
  },
  {
    title: "Then the data behind it", text: "SQL Server, Cosmos DB and MySQL. I read the execution plan before I touch the query.",
    link: "/expertise/#database", linkText: "Database engineering", hue: "cyan", ground: "#d9f4f5", file: "experience.sql", lang: "sql",
    code: `SELECT Company, Title, StartDate
FROM   dbo.Experience
WHERE  Engineer = "Aravindaswamy"
ORDER BY StartDate DESC;`.replaceAll('"', "'"),
    output: <table className="w-full text-left"><tbody>{roles.map((r) => <tr key={r.id}><td className="pr-3">{r.short}</td><td>{r.start}</td></tr>)}</tbody></table>,
  },
  {
    title: "An interface people enjoy", text: "React and Angular components that stay quick, clear and usable on any screen.",
    link: "/expertise/#frontend", linkText: "Frontend engineering", hue: "blue", ground: "#dcebff", file: "Projects.tsx", lang: "tsx",
    code: `export function Projects({ items }) {
  return (
    <ul className="grid">
      {items.map((p) => (
        <Card key={p.id} title={p.name} />
      ))}
    </ul>
  );
}`,
    output: <ul className="grid grid-cols-2 gap-1.5 font-sans">{projects.map((p) => <li key={p.slug} className="truncate rounded-md px-2 py-1.5 font-semibold" style={{ background: `color-mix(in srgb, var(--${p.hue}) 14%, #fff)`, color: `var(--${p.hue})` }}>{p.name}</li>)}</ul>,
  },
  {
    title: "And AI where it helps", text: "LLM features that take manual work off support teams, with checked output and a person in charge.",
    link: "/expertise/#ai", linkText: "AI and LLM engineering", hue: "coral", ground: "#ffe6dc", file: "TicketAssistant.cs", lang: "csharp",
    code: `var draft = await llm.SuggestAsync(ticket);

if (!draft.IsValid)
    return Triage.Manual(ticket);

// A person always makes the final call.
return Triage.ForReview(draft);`,
    output: <><p className="text-ok">Suggestion ready for review</p><p>Info Vision: about 20% less manual handling (estimate)</p></>,
  },
];

const keyRows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
const bootLines = ["> dotnet run", "Building...", "Now listening on: http://localhost:8080", "Application started."];

/** The idle desktop: portrait window plus a terminal that starts up on its own. */
function Desktop() {
  const still = useReducedMotion();
  const [shown, setShown] = useState(1);
  useEffect(() => {
    if (still || shown >= bootLines.length) return;
    const t = setTimeout(() => setShown(shown + 1), 750);
    return () => clearTimeout(t);
  }, [shown, still]);
  return (
    <div className="relative h-full bg-[linear-gradient(140deg,#cfc4ff,#bfe3ff_55%,#ffd3c2)]">
      <figure className="absolute left-[7%] top-[9%] w-[44%] overflow-hidden rounded-xl bg-white shadow-xl shadow-indigo-900/20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/portrait.webp")} width={640} height={640} alt="Portrait of Aravindaswamy Arumugam" fetchPriority="high" className="aspect-square w-full object-cover" />
      </figure>
      <div aria-hidden className="absolute bottom-[9%] right-[6%] w-[60%] rounded-xl bg-white p-3 font-mono text-[clamp(10px,1vw,13px)] leading-relaxed shadow-xl shadow-indigo-900/20 sm:p-4">
        {bootLines.map((l, i) => <p key={l} className={`${i === 0 ? "text-[var(--violet)]" : i === 3 ? "text-ok" : ""} ${still || i < shown ? "" : "invisible"}`}>{l}</p>)}
        <span className="caret !ml-0" />
      </div>
    </div>
  );
}

function Computer({ index, chars }: { index: number; chars: number }) {
  const scene = scenes[index];
  const done = scene && chars >= scene.code.length;
  const pressed = scene && !done ? scene.code[Math.max(0, chars - 1)]?.toLowerCase() : "";
  return (
    <div className="mx-auto w-full max-w-[640px]" style={{ "--hue": `var(--${scene?.hue ?? "violet"})` } as React.CSSProperties}>
      <div className="monitor">
        <div className="screen h-[clamp(215px,36svh,300px)] lg:h-[min(27vw,46svh,390px)]">
          {!scene ? <Desktop /> : (
            <div aria-hidden className="flex h-full flex-col">
              <div className="flex items-center gap-2 border-b border-line bg-raised px-3 py-1.5 text-[13px]">
                <i className="size-2.5 rounded-full bg-[#ff7a6b]" /><i className="size-2.5 rounded-full bg-[#ffc24b]" /><i className="size-2.5 rounded-full bg-[#4ecb8d]" />
                <span className="ml-2 rounded-md bg-white px-2.5 py-0.5 font-medium">{scene.file}</span>
                <span className="ml-auto text-muted">{done ? "Running" : "Typing"}</span>
              </div>
              <pre className="min-h-0 flex-1 overflow-hidden p-3 font-mono text-[clamp(10px,1.02vw,14px)] leading-[1.55] sm:px-4"><code>{highlight(scene.code.slice(0, chars), scene.lang)}</code><span className="caret" /></pre>
              <div className={`overflow-hidden border-line bg-[color-mix(in_srgb,var(--hue)_7%,#fff)] px-4 font-mono text-[clamp(10px,.95vw,13px)] leading-normal transition-all duration-500 ${done ? "max-h-[48%] border-t py-2.5 opacity-100" : "max-h-0 opacity-0"}`}>{scene.output}</div>
            </div>
          )}
        </div>
        <div className="chin" aria-hidden />
      </div>
      <div aria-hidden>
        <div className="neck" /><div className="foot" />
        <div className="keyboard hidden sm:block">
          {keyRows.map((row, r) => <div key={row} style={{ paddingInline: `${r * 4}%` }}>{[...row].map((k) => <span key={k} className={`key ${pressed === k ? "down" : ""}`}>{k.toUpperCase()}</span>)}</div>)}
          <div><span className={`key !w-1/2 !flex-none ${pressed === " " || pressed === "\n" ? "down" : ""}`} /></div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const steps = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const [view, setView] = useState({ index: -1, chars: 0 });
  const { scrollYProgress } = useScroll({ target: steps, offset: ["start 75%", "end 75%"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const at = p * scenes.length;
    const index = p <= 0 ? -1 : Math.min(scenes.length - 1, Math.floor(at));
    // Typing takes the first 55% of a scene; the output stays up for the rest.
    const chars = index < 0 ? 0 : still ? scenes[index].code.length : Math.min(scenes[index].code.length, Math.ceil(((at - index) / 0.55) * scenes[index].code.length));
    setView((v) => (v.index === index && v.chars === chars ? v : { index, chars }));
  });

  const ground = scenes[view.index]?.ground ?? "#e9edff";
  return (
    <section id="top" className="transition-colors duration-700" style={{ backgroundColor: ground }}>
      <div className="wrap lg:grid lg:grid-cols-[1fr_1.12fr] lg:gap-x-14">
        <div className="flex flex-col justify-center pb-10 pt-28 lg:min-h-svh lg:pb-16">
          <h1 className="rise text-[clamp(2.3rem,4.3vw,4.1rem)]">
            <span className="whitespace-nowrap">{profile.shortName}</span>
            <span className="gradient-text mt-2 block text-[.6em]">{profile.title}</span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-lg text-muted sm:text-xl">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects/" className="btn btn-main">View projects<ArrowRight size={18} aria-hidden /></Link>
            <a href={asset(profile.resumePdf)} download className="btn btn-line !bg-white"><Download size={18} aria-hidden />Resume</a>
            <a href={profile.github} className="btn btn-line !bg-white !px-3.5" aria-label="GitHub profile"><GitHubIcon /></a>
            <a href={profile.linkedin} className="btn btn-line !bg-white !px-3.5" aria-label="LinkedIn profile"><LinkedInIcon /></a>
          </div>
          <p className="mt-7 text-muted">{profile.location}. <Link href="/#contact" className="font-medium text-ink underline underline-offset-4">Open to senior engineering roles</Link></p>
          <p className="mt-3 hidden text-muted lg:block">Scroll down and the computer starts coding.</p>
        </div>

        <div className="sticky top-16 z-10 py-4 transition-colors duration-700 lg:top-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:flex lg:h-svh lg:items-center lg:pt-20" style={{ backgroundColor: ground }}>
          <Computer index={view.index} chars={view.chars} />
        </div>

        <div ref={steps}>
          {scenes.map((s) => (
            <div key={s.file} className="flex min-h-[85svh] flex-col justify-end pb-[12svh] lg:min-h-svh lg:justify-center lg:pb-0" style={{ "--hue": `var(--${s.hue})` } as React.CSSProperties}>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl">{s.title}</h2>
              <p className="mt-4 max-w-[42ch] text-lg text-[#45486a] sm:text-xl">{s.text}</p>
              <Link href={s.link} className="mt-4 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-hue">{s.linkText}<ArrowRight size={18} aria-hidden /></Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
