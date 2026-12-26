import { ArrowRight, Download, FileText, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Hero } from "@/components/hero";
import { GitHubIcon, Icon, LinkedInIcon } from "@/components/icons";
import { Reveal, ScrollLine, Spotlight } from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import { education, profile, roles } from "@/content/profile";
import { expertise } from "@/content/expertise";
import { projects } from "@/content/projects";
import { asset, hueVar, siteUrl } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: `${siteUrl}/` } };

const facts = [
  { value: "6+", label: "years building enterprise web applications" },
  { value: String(roles.length), label: "product and services companies" },
  { value: "~20%", label: "estimated cut in manual handling from LLM-assisted features at Info Vision" },
];

const person = {
  "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: profile.title, url: siteUrl,
  image: `${siteUrl}/portrait.webp`, email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Bangalore", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: roles[0].company }, sameAs: [profile.linkedin, profile.github],
  knowsAbout: ["C#", "ASP.NET Core", "React", "Microsoft Azure", "SQL Server", "Microservices", "LLM integration"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Hero />

      <section id="about" className="bg-[var(--band)] py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <h2 className="text-4xl sm:text-5xl">I build the backend, the interface and the parts in between</h2>
            <div className="mt-7 max-w-[62ch] space-y-4 text-lg text-muted">
              <p>I am a full-stack engineer working mainly in C#, .NET and React. Since 2020 I have delivered e-commerce, computer vision, survey and real estate applications, from the SQL behind a checkout to the Azure Functions behind high-volume data collection.</p>
              <p>In my current role at {roles[0].short} I add LLM-assisted features to a live business application and own production incidents alongside QA and support. That mix keeps me practical: I care about features that ship, and about what happens after they do.</p>
              <p>I am most interested in cloud architecture, microservices, delivery pipelines and AI-assisted product engineering.</p>
            </div>
            <h3 className="mt-10 text-xl">Education</h3>
            <p className="mt-2 text-muted">{education[0].award}, {education[0].school}, {education[0].year}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="divide-y divide-line border-y border-line">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col-reverse py-6"><dt className="mt-1 text-muted">{f.label}</dt><dd className="text-5xl font-semibold tracking-tight">{f.value}</dd></div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section id="expertise" className="py-20 sm:py-28">
        <div className="wrap">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl sm:text-5xl">Technical expertise</h2>
              <p className="mt-4 max-w-[58ch] text-lg text-muted">Seven areas, each with diagrams, code and something to try. I show where I used each skill instead of a percentage.</p>
            </div>
            <Link href="/expertise/" className="btn btn-line">Explore all seven<ArrowRight size={18} aria-hidden /></Link>
          </Reveal>
          <ul className="mt-12 grid gap-4 md:grid-cols-6">
            {expertise.map((e, i) => (
              <li key={e.id} className={i < 3 ? "md:col-span-2" : i < 5 ? "md:col-span-3" : "md:col-span-3"}>
                <Reveal delay={(i % 3) * 0.07} className="h-full">
                  <Spotlight className="tint h-full p-6" style={hueVar(e.hue)}>
                    <Icon name={e.icon} size={30} strokeWidth={1.6} className="text-hue" />
                    <h3 className="mt-5 text-xl"><Link href={`/expertise/#${e.id}`} className="after:absolute after:inset-0">{e.title}</Link></h3>
                    <p className="mt-2 text-muted">{e.skills.filter((s) => s.roles !== "working").slice(0, 4).map((s) => s.name).join(", ")}</p>
                  </Spotlight>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="experience" className="bg-[var(--band)] py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-4xl sm:text-5xl">Professional experience</h2>
            <p className="mt-4 text-lg text-muted">From associate engineer to technical specialist, on both product and services teams.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={asset(profile.resumePdf)} download className="btn btn-main"><Download size={18} aria-hidden />Resume (PDF)</a>
              <a href={asset(profile.resumeDocx)} download className="btn btn-line"><FileText size={18} aria-hidden />Word</a>
            </div>
          </div>
          <ScrollLine>
            <ol className="space-y-12">
              {roles.map((r) => (
                <li key={r.id} className="relative pl-10">
                  <span aria-hidden className="absolute left-0 top-1.5 size-4 rounded-full border-[3px] border-[var(--blue)] bg-white" />
                  <Reveal>
                    <p className="text-muted">{r.start} to {r.end}</p>
                    <h3 className="mt-1 text-2xl">{r.title}</h3>
                    <p className="mt-1.5 font-medium">{r.company}, {r.location}</p>
                    <ul className="mt-4 max-w-[68ch] list-disc space-y-2 pl-5 text-muted marker:text-[var(--blue)]">{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                    <ul className="mt-5 flex flex-wrap gap-2">{r.stack.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                  </Reveal>
                </li>
              ))}
            </ol>
          </ScrollLine>
        </div>
      </section>

      <section id="projects" className="py-20 sm:py-28">
        <div className="wrap">
          <Reveal>
            <h2 className="text-4xl sm:text-5xl">Selected projects</h2>
            <p className="mt-4 max-w-[58ch] text-lg text-muted">Work from my professional roles. Client details are left out, and diagrams are simplified.</p>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2">{projects.map((p) => <Reveal key={p.slug} className="h-full"><ProjectCard project={p} /></Reveal>)}</div>
        </div>
      </section>

      <section id="contact" className="bg-[var(--band)] py-20 sm:py-28" style={hueVar("cyan")}>
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <h2 className="text-4xl sm:text-5xl">Let’s talk</h2>
            <p className="mt-4 max-w-[45ch] text-lg text-muted">I am open to senior full-stack and .NET engineering roles. Email is the quickest way to reach me.</p>
            <ul className="mt-8 space-y-1">
              <li><a className="flex min-h-11 items-center gap-3 break-all hover:text-hue" href={`mailto:${profile.email}`}><Mail size={20} aria-hidden className="shrink-0" />{profile.email}</a></li>
              <li><a className="flex min-h-11 items-center gap-3 hover:text-hue" href={profile.linkedin}><LinkedInIcon />LinkedIn</a></li>
              <li><a className="flex min-h-11 items-center gap-3 hover:text-hue" href={profile.github}><GitHubIcon />GitHub</a></li>
              <li className="flex min-h-11 items-center gap-3"><MapPin size={20} aria-hidden />{profile.location}</li>
            </ul>
          </Reveal>
          <Reveal delay={0.1}><ContactForm /></Reveal>
        </div>
      </section>
    </>
  );
}
