"use client";
import { motion } from "motion/react";
import { useState, type ReactNode } from "react";
import type { Expertise } from "@/content/expertise";

type Snippet = NonNullable<Expertise["code"]>[number];

const keywords: Record<Snippet["lang"], RegExp> = {
  csharp: /^(public|private|protected|override|sealed|class|readonly|get|set|new|void|if|is|null|return|throw|async|await|var|try|catch|false|true|string|int)$/,
  tsx: /^(export|function|const|return|if|throw|new|import|from|null)$/,
  sql: /^(CREATE|OR|ALTER|PROCEDURE|AS|BEGIN|END|SET|NOCOUNT|ON|SELECT|FROM|WHERE|AND|ORDER|BY|DESC|WITH|JOIN|OVER|PARTITION|NONCLUSTERED|INDEX|INCLUDE|INT|DATE|DAY)$/,
  json: /^(true|false|null)$/,
};

/** Small tokenizer: enough for these snippets, and avoids shipping a highlighting library. */
export function highlight(body: string, lang: Snippet["lang"]): ReactNode[] {
  const comment = lang === "sql" ? "--[^\\n]*" : "\\/\\/[^\\n]*";
  const pattern = new RegExp(`(${comment})|("[^"\\n]*"?|${lang === "sql" ? "'[^'\\n]*'?|" : ""}\`[^\`]*\`)|([A-Za-z_]\\w*)|(\\d+)`, "g");
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of body.matchAll(pattern)) {
    const cls = m[1] ? "tk-c" : m[2] ? "tk-s" : m[4] ? "tk-n" : keywords[lang].test(m[0]) ? "tk-k" : /^[A-Z][a-z]/.test(m[0]) ? "tk-t" : "";
    if (!cls) continue;
    out.push(body.slice(last, m.index), <span key={m.index} className={cls}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  out.push(body.slice(last));
  return out;
}

export function CodeTabs({ snippets }: { snippets: Snippet[] }) {
  const [index, setIndex] = useState(0);
  const snippet = snippets[index];
  return (
    <div className="panel min-w-0 overflow-hidden">
      <div className="flex gap-1 overflow-x-auto border-b border-line p-2">
        {snippets.map((s, i) => <button key={s.title} type="button" className="tab" aria-pressed={i === index} onClick={() => setIndex(i)}>{s.title}</button>)}
      </div>
      <pre tabIndex={0} aria-label={`${snippet.title} code example`} className="overflow-x-auto p-5 font-mono text-[.84rem] leading-relaxed"><code>
        {snippet.body.split("\n").map((line, i) => (
          <motion.span key={snippet.title + i} data-reveal className="block min-h-[1.6em]" initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.055, duration: 0.3 }}>
            {highlight(line, snippet.lang)}
          </motion.span>
        ))}
      </code></pre>
    </div>
  );
}
