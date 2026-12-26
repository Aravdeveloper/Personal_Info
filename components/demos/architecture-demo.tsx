"use client";
import { useState } from "react";

const parts = {
  lb: { label: "Load balancer", role: "Spreads traffic and removes unhealthy instances.", loss: "One API instance takes all traffic, and a deployment or crash means downtime." },
  cache: { label: "Cache", role: "Answers repeated reads without touching the database.", loss: "Every read reaches the database. It becomes the bottleneck at peak load." },
  queue: { label: "Queue and workers", role: "Moves slow work such as email and reports out of the request.", loss: "Users wait for the slowest dependency, and its outage becomes your outage." },
  replica: { label: "Read replica", role: "Serves reports and heavy reads away from the primary.", loss: "A long report competes with checkout for the same locks and memory." },
  trace: { label: "Tracing and alerts", role: "Shows where time goes across every hop.", loss: "The system may still work, but diagnosing a failure becomes guesswork." },
};
type Part = keyof typeof parts;

export function ArchitectureDemo() {
  const [off, setOff] = useState<Part[]>([]);
  const has = (p: Part) => !off.includes(p);
  const box = (text: string, p?: Part) => (
    <div className={`rounded-xl border px-3 py-3 text-center text-[.95rem] font-semibold leading-tight transition-all duration-300 ${p && !has(p) ? "border-dashed border-bad text-muted line-through opacity-60" : "border-line bg-bg"}`}>{text}</div>
  );
  return (
    <div className="panel p-5 sm:p-6">
      <h3 className="text-xl">Try it: remove a component</h3>
      <p className="mt-2 text-muted">A typical scalable web system. Switch parts off to see why each one is there.</p>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="grid content-start gap-2" role="img" aria-label="Layered system: clients, load balancer, API instances, cache and queue with workers, primary database and read replica, with tracing across all layers">
          {box("Web and mobile clients")}
          {box("Load balancer", "lb")}
          <div className="grid grid-cols-3 gap-2">{box("API 1")}{box("API 2", "lb")}{box("API 3", "lb")}</div>
          <div className="grid grid-cols-2 gap-2">{box("Cache", "cache")}{box("Queue and workers", "queue")}</div>
          <div className="grid grid-cols-2 gap-2">{box("Primary database")}{box("Read replica", "replica")}</div>
          {box("Tracing and alerts", "trace")}
        </div>
        <ul className="space-y-1">
          {(Object.keys(parts) as Part[]).map((p) => (
            <li key={p}>
              <label className="flex cursor-pointer gap-3 rounded-xl p-3 hover:bg-raised">
                <input type="checkbox" checked={has(p)} onChange={() => setOff((o) => (o.includes(p) ? o.filter((x) => x !== p) : [...o, p]))} className="mt-1 size-5 shrink-0 accent-[var(--hue)]" />
                <span className="min-h-[4.6em] sm:min-h-[3em]"><span className="block font-semibold">{parts[p].label}</span><span className={has(p) ? "text-muted" : "text-bad"}>{has(p) ? parts[p].role : parts[p].loss}</span></span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
