"use client";
import { useState } from "react";
import type { DiagramSpec } from "@/content/projects";

/** Node-and-edge diagram. Select a node to read what it does and highlight its connections. */
export function Diagram({ spec, caption }: { spec: DiagramSpec; caption: string }) {
  const width = spec.width ?? 790;
  const [active, setActive] = useState(spec.nodes[0].id);
  const find = (id: string) => spec.nodes.find((n) => n.id === id)!;
  const current = find(active);

  return (
    <figure className="panel overflow-hidden">
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`${caption} (diagram)`}>
        <div className="relative" style={{ minWidth: 680, aspectRatio: `${width} / ${spec.height}` }}>
          <svg viewBox={`0 0 ${width} ${spec.height}`} className="absolute inset-0 size-full" aria-hidden>
            {spec.edges.map(([from, to]) => {
              const a = find(from), b = find(to), mid = (a.x + b.x) / 2;
              return <path key={from + to} className={`edge ${from === active || to === active ? "" : "dim"}`} d={`M${a.x} ${a.y} C${mid} ${a.y} ${mid} ${b.y} ${b.x} ${b.y}`} />;
            })}
          </svg>
          {spec.nodes.map((n) => (
            <button key={n.id} type="button" onClick={() => setActive(n.id)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(n.id)} aria-pressed={active === n.id}
              className={`absolute w-[136px] -translate-x-1/2 -translate-y-1/2 rounded-xl border px-2 py-2.5 text-center leading-tight transition-colors ${active === n.id ? "border-hue bg-raised" : "border-line bg-bg"}`}
              style={{ left: `${(n.x / width) * 100}%`, top: `${(n.y / spec.height) * 100}%` }}>
              <span className="block text-[.95rem] font-semibold">{n.label}</span>
              {n.sub && <span className="block text-[.82rem] text-muted">{n.sub}</span>}
            </button>
          ))}
        </div>
      </div>
      <figcaption className="border-t border-line p-5">
        <p aria-live="polite" className="min-h-[3.2em] max-w-[75ch]"><strong className="text-hue">{current.label}.</strong> {current.note}</p>
        <p className="mt-2 text-sm text-muted">{caption}. Select a box to see its role.</p>
      </figcaption>
    </figure>
  );
}
