import type { Metadata } from "next";
import { Reveal } from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/content/projects";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = { title: "Projects", alternates: { canonical: `${siteUrl}/projects/` }, description: "Case studies from real estate, survey, computer vision and e-commerce applications built with .NET, React, Angular, Azure and SQL Server." };

export default function ProjectsPage() {
  return (
    <div className="relative isolate overflow-hidden pb-24 pt-32 sm:pt-40">
      <div className="aurora" aria-hidden><i /><i /></div>
      <div className="wrap">
        <h1 className="rise text-5xl sm:text-6xl">Projects</h1>
        <p className="rise mt-5 max-w-[60ch] text-lg text-muted" style={{ animationDelay: ".1s" }}>Four systems from my professional roles. Each page covers the problem, my part in it and how the pieces fit, without confidential client detail.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">{projects.map((p) => <Reveal key={p.slug} className="h-full"><ProjectCard project={p} as="h2" /></Reveal>)}</div>
      </div>
    </div>
  );
}
