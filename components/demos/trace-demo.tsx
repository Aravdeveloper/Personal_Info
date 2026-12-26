"use client";
import { useState } from "react";

const scenarios = {
  healthy: { label: "Healthy", finding: "Nothing dominates. The function spends most of its time on the database write, which is expected.", spans: [["POST /responses", 0, 48], ["Queue: enqueue", 22, 16], ["Function: process", 60, 120], ["Key Vault: secret", 66, 14], ["Cosmos DB: upsert", 88, 62]] },
  cold: { label: "Cold start", finding: "There is a long gap between the enqueue and the function starting. The code is fine; the host was not warm.", spans: [["POST /responses", 0, 48], ["Queue: enqueue", 22, 16], ["Function: process", 620, 180], ["Key Vault: secret", 640, 60], ["Cosmos DB: upsert", 712, 64]] },
  slow: { label: "Slow dependency", finding: "The function looks slow, but nearly all its time is inside one Cosmos DB call. Check throttling and the partition key first.", spans: [["POST /responses", 0, 48], ["Queue: enqueue", 22, 16], ["Function: process", 60, 760], ["Key Vault: secret", 66, 14], ["Cosmos DB: upsert", 88, 706]] },
} satisfies Record<string, { label: string; finding: string; spans: [string, number, number][] }>;

export function TraceDemo() {
  const [key, setKey] = useState<keyof typeof scenarios>("healthy");
  const { spans, finding } = scenarios[key];
  const total = Math.max(...spans.map(([, start, length]) => Number(start) + Number(length)));
  return (
    <div className="panel p-5 sm:p-6">
      <h3 className="text-xl">Try it: read a distributed trace</h3>
      <p className="mt-2 text-muted">One survey response, followed from API to storage. Switch scenarios and find the delay.</p>
      <div className="mt-4 flex flex-wrap gap-1">
        {(Object.keys(scenarios) as (keyof typeof scenarios)[]).map((k) => <button key={k} type="button" className="tab" aria-pressed={k === key} onClick={() => setKey(k)}>{scenarios[k].label}</button>)}
      </div>
      <ul className="mt-5 space-y-3">
        {spans.map(([name, start, length]) => (
          <li key={name} className="grid items-center gap-x-4 gap-y-1 sm:grid-cols-[11rem_1fr]">
            <span className="flex justify-between text-[.95rem]">{name}<span className="tabular-nums text-muted">{length} ms</span></span>
            <span aria-hidden className="relative h-6 rounded-md bg-raised">
              <span className="absolute inset-y-1 rounded bg-hue transition-all duration-500" style={{ left: `${(Number(start) / total) * 100}%`, width: `max(4px, ${(Number(length) / total) * 100}%)` }} />
            </span>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="mt-5 min-h-[3.2em]"><strong>{total} ms in total.</strong> {finding}</p>
      <p className="mt-2 text-sm text-muted">Illustrative timings, not production data.</p>
    </div>
  );
}
