import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Spotlight } from "@/components/motion";
import { roles } from "@/content/profile";
import type { Project } from "@/content/projects";
import { hueVar } from "@/lib/site";

export function ProjectCard({ project, as: Heading = "h3" }: { project: Project; as?: "h2" | "h3" }) {
  const role = roles.find((r) => r.id === project.role)!;
  const tech = [...project.stack.frontend, ...project.stack.backend, ...project.stack.database].slice(0, 6);
  const { nodes, edges, height } = project.diagram;
  return (
    <Spotlight className="flex h-full flex-col" style={hueVar(project.hue)}>
      <svg viewBox={`0 0 790 ${height}`} className="w-full border-b border-line bg-[color-mix(in_srgb,var(--hue)_12%,#fff)]" aria-hidden>
        {edges.map(([from, to]) => {
          const a = nodes.find((n) => n.id === from)!, b = nodes.find((n) => n.id === to)!, mid = (a.x + b.x) / 2;
          return <path key={from + to} className="edge" style={{ strokeWidth: 2.5 }} d={`M${a.x} ${a.y} C${mid} ${a.y} ${mid} ${b.y} ${b.x} ${b.y}`} />;
        })}
        {nodes.map((n) => (
          <g key={n.id}>
            <rect x={n.x - 74} y={n.y - 27} width="148" height="54" rx="14" fill="var(--surface)" stroke="var(--line)" strokeWidth="2" />
            <text x={n.x} y={n.y + 6} textAnchor="middle" fill="var(--ink)" fontSize="18" fontWeight="600">{n.label}</text>
          </g>
        ))}
      </svg>
      <div className="relative flex grow flex-col p-6">
        <p className="text-muted">{role.company}, {role.start} to {role.end}</p>
        <Heading className="mt-2 text-2xl">
          <Link href={`/projects/${project.slug}/`} className="after:absolute after:inset-0">{project.name}</Link>
        </Heading>
        <p className="mt-3 text-muted">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2">{tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
        <p aria-hidden className="mt-auto flex items-center gap-2 pt-6 font-semibold text-hue">Read the case study<ArrowRight size={18} /></p>
      </div>
    </Spotlight>
  );
}
