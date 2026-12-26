import type { Metadata } from "next";
import Link from "next/link";
import type { ComponentType } from "react";
import { CodeTabs } from "@/components/code-tabs";
import { AiDemo } from "@/components/demos/ai-demo";
import { ArchitectureDemo } from "@/components/demos/architecture-demo";
import { QueueDemo } from "@/components/demos/queue-demo";
import { SearchDemo } from "@/components/demos/search-demo";
import { SqlDemo } from "@/components/demos/sql-demo";
import { TraceDemo } from "@/components/demos/trace-demo";
import { Diagram } from "@/components/diagram";
import { Evidence } from "@/components/evidence";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { expertise } from "@/content/expertise";
import { projects } from "@/content/projects";
import { hueVar, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Technical expertise",
  alternates: { canonical: `${siteUrl}/expertise/` },
  description: "Backend, frontend, Azure, database, distributed systems, architecture and AI engineering, with interactive demos, diagrams and code.",
};

const demos: Record<string, ComponentType> = { frontend: SearchDemo, azure: TraceDemo, database: SqlDemo, distributed: QueueDemo, architecture: ArchitectureDemo, ai: AiDemo };

export default function ExpertisePage() {
  return (
    <>
      <div className="relative isolate overflow-hidden pb-12 pt-32 sm:pt-40">
        <div className="aurora" aria-hidden><i /><i /></div>
        <div className="wrap">
          <h1 className="rise text-5xl sm:text-6xl">Technical expertise</h1>
          <p className="rise mt-5 max-w-[60ch] text-lg text-muted" style={{ animationDelay: ".1s" }}>How I approach each part of a system, with examples you can run. The code and scenarios here are written for this site; none of it is client work.</p>
        </div>
      </div>
      <nav aria-label="Specializations" className="sticky top-16 z-40 border-y border-line bg-[var(--glass)] backdrop-blur-xl">
        <ul className="wrap flex overflow-x-auto">
          {expertise.map((e) => <li key={e.id} className="shrink-0"><a href={`#${e.id}`} className="tab flex items-center gap-2" style={hueVar(e.hue)}><Icon name={e.icon} size={17} className="text-hue" />{e.title.replace(/ engineering| and distributed systems| and architecture|System /, "").replace(/^d/, "D")}</a></li>)}
        </ul>
      </nav>
      {expertise.map((e, i) => {
        const Demo = demos[e.id];
        return (
          <section key={e.id} id={e.id} aria-labelledby={`${e.id}-title`} style={hueVar(e.hue)} className={`scroll-mt-4 py-20 sm:py-28 ${i % 2 ? "bg-[color-mix(in_srgb,var(--hue)_5%,var(--bg))]" : ""}`}>
            <div className="wrap">
              <Reveal className="flex flex-col gap-6 sm:flex-row">
                <span aria-hidden className="grid size-16 shrink-0 place-items-center rounded-2xl bg-[color-mix(in_srgb,var(--hue)_18%,transparent)] text-hue"><Icon name={e.icon} size={32} strokeWidth={1.6} /></span>
                <div>
                  <h2 id={`${e.id}-title`} className="text-4xl sm:text-5xl">{e.title}</h2>
                  <p className="mt-4 max-w-[62ch] text-xl text-muted">{e.lead}</p>
                </div>
              </Reveal>
              <dl className={`mt-12 grid gap-x-10 gap-y-8 ${e.points.length === 4 ? "sm:grid-cols-2" : "md:grid-cols-3"}`}>
                {e.points.map((p) => <div key={p.title} className="border-t-2 border-hue pt-4"><dt className="text-lg font-semibold">{p.title}</dt><dd className="mt-1.5 text-muted">{p.text}</dd></div>)}
              </dl>
              {e.diagram && <Reveal className="mt-12"><Diagram spec={e.diagram} caption={e.diagram.caption} /></Reveal>}
              <div className="mt-10 grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
                <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6">
                  {Demo && <Demo />}
                  {e.code && <CodeTabs snippets={e.code} />}
                </div>
                <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6">
                  <Evidence skills={e.skills} />
                  <div className="panel p-5 sm:p-6">
                    <h3 className="text-xl">Related projects</h3>
                    <ul className="mt-3">
                      {e.projects.map((slug) => <li key={slug}><Link href={`/projects/${slug}/`} className="flex min-h-11 items-center font-medium text-hue underline decoration-line underline-offset-4 hover:decoration-current">{projects.find((p) => p.slug === slug)!.name}</Link></li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
