"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { expertise } from "@/content/expertise";

function useDebouncedValue<T>(value: T, delay: number): T {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return settled;
}

const all = [...new Set(expertise.flatMap((e) => e.skills.map((s) => s.name)))].sort();

export function SearchDemo() {
  const [term, setTerm] = useState("");
  const [delay, setDelay] = useState(300);
  const [keys, setKeys] = useState(0);
  const [searches, setSearches] = useState(0);
  const settled = useDebouncedValue(term, delay);
  const previous = useRef("");
  const results = useMemo(() => all.filter((n) => n.toLowerCase().includes(settled.trim().toLowerCase())), [settled]);

  useEffect(() => {
    if (previous.current === settled) return;
    previous.current = settled;
    // Counting settled values stands in for the network request a real page would send here.
    const id = requestAnimationFrame(() => setSearches((n) => n + 1));
    return () => cancelAnimationFrame(id);
  }, [settled]);

  return (
    <div className="panel p-5 sm:p-6">
      <h3 className="text-xl">Try it: debounced search</h3>
      <p className="mt-2 text-muted">Type quickly and compare keystrokes with the searches that actually run.</p>
      <label htmlFor="skill-search" className="mt-5 block font-medium">Search my skills</label>
      <input id="skill-search" className="field mt-1.5" value={term} placeholder="For example, azure" autoComplete="off" onChange={(e) => { setTerm(e.target.value); setKeys((k) => k + 1); }} />
      <label htmlFor="debounce" className="mt-4 flex justify-between font-medium">Debounce delay<span className="tabular-nums text-muted">{delay} ms</span></label>
      <input id="debounce" type="range" min={0} max={1000} step={50} value={delay} onChange={(e) => setDelay(+e.target.value)} className="h-11 w-full accent-[var(--hue)]" />
      <dl className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-raised p-4"><dt className="text-muted">Keystrokes</dt><dd className="text-3xl font-semibold tabular-nums">{keys}</dd></div>
        <div className="rounded-xl bg-raised p-4"><dt className="text-muted">Searches run</dt><dd className="text-3xl font-semibold tabular-nums text-hue">{searches}</dd></div>
      </dl>
      <ul aria-label="Matching skills" className="mt-4 flex h-32 flex-wrap content-start gap-2 overflow-y-auto" tabIndex={0}>
        {results.map((r) => <li key={r} className="chip">{r}</li>)}
        {results.length === 0 && <li className="text-muted">No skill matches “{settled}”.</li>}
      </ul>
    </div>
  );
}
