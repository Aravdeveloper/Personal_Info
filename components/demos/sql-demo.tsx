"use client";
import { useMemo, useState } from "react";
import { highlight } from "@/components/code-tabs";

const ROWS = 100_000, CUSTOMERS = 2_000;
let cache: { table: Int32Array; index: Int32Array } | undefined;

/** Builds the table once, then an index of row positions sorted by customer (a stand-in for a B-tree). */
function load() {
  if (cache) return cache;
  const table = new Int32Array(ROWS);
  let seed = 42;
  for (let i = 0; i < ROWS; i++) { seed = (seed * 1103515245 + 12345) % 2147483648; table[i] = 1 + (Math.floor(seed / 65536) % CUSTOMERS); }
  const index = Int32Array.from(table.keys()).sort((a, b) => table[a] - table[b] || a - b);
  return (cache = { table, index });
}

type Mode = "none" | "key" | "covering";

function execute(customer: number, mode: Mode) {
  const { table, index } = load();
  let reads = 0, matches = 0;
  if (mode === "none") {
    for (const id of table) { reads++; if (id === customer) matches++; }
    return { reads, matches, lookups: 0 };
  }
  let low = 0, high = ROWS;
  while (low < high) { const mid = (low + high) >> 1; reads++; if (table[index[mid]] < customer) low = mid + 1; else high = mid; }
  while (low < ROWS && table[index[low]] === customer) { reads++; matches++; low++; }
  const lookups = mode === "key" ? matches : 0;
  return { reads: reads + lookups, matches, lookups };
}

const modes: Record<Mode, { label: string; plan: string[]; note: string }> = {
  none: { label: "No index", plan: ["SELECT", "Clustered Index Scan"], note: "Every row is read to find a few. The cost grows with the table, not with the result." },
  key: { label: "Index on CustomerId", plan: ["SELECT", "Nested Loops", "Index Seek + Key Lookup"], note: "The seek finds the rows quickly, then each one needs a second read to fetch Total and Status." },
  covering: { label: "Covering index", plan: ["SELECT", "Index Seek"], note: "INCLUDE (Total, Status) puts every needed column in the index, so the lookups disappear." },
};

export function SqlDemo() {
  const [mode, setMode] = useState<Mode>("none");
  const [customer, setCustomer] = useState(742);
  const result = useMemo(() => execute(customer, mode), [customer, mode]);
  const width = Math.max(1, (Math.log10(result.reads + 1) / Math.log10(ROWS)) * 100);
  return (
    <div className="panel p-5 sm:p-6">
      <h3 className="text-xl">Try it: scan, seek or cover</h3>
      <p className="mt-2 text-muted">This runs over 100,000 generated rows in your browser and counts each read.</p>
      <pre tabIndex={0} aria-label="Query being run" className="mt-4 overflow-x-auto rounded-xl bg-bg p-4 font-mono text-[.84rem] leading-relaxed"><code>{highlight(`SELECT Id, CreatedAt, Total, Status\nFROM   dbo.Orders\nWHERE  CustomerId = ${customer};`, "sql")}</code></pre>
      <label htmlFor="customer" className="mt-4 flex justify-between font-medium">Customer<span className="tabular-nums text-muted">{customer}</span></label>
      <input id="customer" type="range" min={1} max={CUSTOMERS} value={customer} onChange={(e) => setCustomer(+e.target.value)} className="h-11 w-full accent-[var(--hue)]" />
      <div className="flex flex-wrap gap-1">{(Object.keys(modes) as Mode[]).map((m) => <button key={m} type="button" className="tab" aria-pressed={m === mode} onClick={() => setMode(m)}>{modes[m].label}</button>)}</div>
      <div aria-live="polite" className="mt-5">
        <p className="flex flex-wrap items-baseline gap-x-3"><span className="text-4xl font-semibold tabular-nums text-hue">{result.reads.toLocaleString("en-US")}</span><span>reads to return {result.matches} rows</span></p>
        <div aria-hidden className="mt-3 h-3 overflow-hidden rounded-full bg-raised"><div className="h-full rounded-full bg-hue transition-all duration-500" style={{ width: `${width}%` }} /></div>
        <p className="mt-1.5 text-sm text-muted">Bar uses a logarithmic scale.</p>
        <ol aria-label="Execution plan" className="mt-4 flex flex-wrap items-center gap-2">
          {modes[mode].plan.map((p, i) => <li key={p} className="flex items-center gap-2">{i > 0 && <span aria-hidden className="text-muted">←</span>}<span className="chip">{p}</span></li>)}
        </ol>
        <p className="mt-3 min-h-[3.2em]">{modes[mode].note}</p>
      </div>
    </div>
  );
}
