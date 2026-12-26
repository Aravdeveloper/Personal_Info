import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Diagram } from "@/components/diagram";
import { Reveal } from "@/components/motion";
import { roles } from "@/content/profile";
import { projects } from "@/content/projects";
import { hueVar, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.name, description: project.summary, alternates: { canonical: `${siteUrl}/projects/${slug}/` } } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const p = projects[index], next = projects[(index + 1) % projects.length];
  const role = roles.find((r) => r.id === p.role)!;
  const stack = [["Frontend", p.stack.frontend], ["Backend", p.stack.backend], ["Database", p.stack.database], ["Cloud and delivery", p.stack.cloud]] as const;

  return (
    <article style={hueVar(p.hue)}>
      <div className="relative isolate overflow-hidden pb-16 pt-28 sm:pt-32">
        <div className="aurora" aria-hidden><i /><i /></div>
        <div className="wrap">
          <Link href="/projects/" className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-ink"><ArrowLeft size={18} aria-hidden />All projects</Link>
          <h1 className="rise mt-6 text-5xl sm:text-6xl">{p.name}</h1>
          <p className="rise mt-5 max-w-[60ch] text-xl text-muted" style={{ animationDelay: ".1s" }}>{p.overview}</p>
          <p className="mt-6 font-medium">{role.title} at {role.company}, {role.start} to {role.end}</p>
        </div>
      </div>

      <div className="wrap space-y-20 pb-24">
        <Reveal className="grid gap-10 md:grid-cols-2">
          <section><h2 className="text-3xl">Business problem</h2><p className="mt-4 text-lg text-muted">{p.problem}</p></section>
          <section><h2 className="text-3xl">My responsibilities</h2><ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-hue">{p.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul></section>
        </Reveal>

        <section>
          <h2 className="text-3xl">Architecture</h2>
          <p className="mt-4 max-w-[68ch] text-lg text-muted">{p.architecture}</p>
          <div className="mt-8"><Diagram spec={p.diagram} caption="Simplified illustration, not the client's production design" /></div>
        </section>

        <section>
          <h2 className="text-3xl">Challenges and solutions</h2>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {p.challenges.map((c) => (
              <li key={c.challenge} className="py-6"><Reveal className="grid gap-x-10 gap-y-2 md:grid-cols-2"><h3 className="text-xl leading-snug">{c.challenge}</h3><p className="text-muted">{c.solution}</p></Reveal></li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-3xl">Technology</h2>
          <dl className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stack.filter(([, items]) => items.length > 0).map(([name, items]) => (
              <div key={name}><dt className="font-semibold">{name}</dt>{items.map((t) => <dd key={t} className="mt-1.5 text-muted">{t}</dd>)}</div>
            ))}
          </dl>
        </section>

        <section className="panel p-6 sm:p-10">
          <h2 className="text-3xl">Results</h2>
          <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-center">
            {p.metric && <p className="shrink-0 md:max-w-60"><span className="block text-7xl font-semibold tracking-tight text-hue">{p.metric.prefix}{p.metric.value}{p.metric.suffix}</span><span className="text-muted">{p.metric.label}</span></p>}
            <ul className="list-disc space-y-3 pl-5 text-lg marker:text-hue">{p.results.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
        </section>

        <Link href={`/projects/${next.slug}/`} className="group flex items-center justify-between gap-6 border-t border-line pt-8 text-2xl font-semibold sm:text-3xl" style={hueVar(next.hue)}>
          <span><span className="block text-base font-normal text-muted">Next project</span>{next.name}</span>
          <ArrowRight aria-hidden className="shrink-0 text-hue transition-transform group-hover:translate-x-2" />
        </Link>
      </div>
    </article>
  );
}
