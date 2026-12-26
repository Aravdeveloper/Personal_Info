"use client";
import { motion } from "motion/react";
import type { Skill } from "@/content/expertise";
import { roles } from "@/content/profile";

const timeline = [...roles].reverse();

/** Shows where each skill was used, employer by employer, instead of a made-up percentage. */
export function Evidence({ skills }: { skills: Skill[] }) {
  const used = skills.filter((s) => Array.isArray(s.roles));
  const core = skills.filter((s) => s.roles === "core");
  const working = skills.filter((s) => s.roles === "working");
  return (
    <div className="panel p-5 sm:p-6">
      <h3 className="text-xl">Where I have used it</h3>
      <ul className="mt-5 space-y-4">
        {used.map((s, row) => {
          const where = timeline.filter((r) => s.roles.includes(r.id));
          return (
            <li key={s.name}>
              <div className="flex flex-wrap justify-between gap-x-4 leading-snug">
                <span className="font-semibold">{s.name}</span>
                <span className="text-[.9rem] text-muted">{where.map((r) => r.short).join(", ")}</span>
              </div>
              <div aria-hidden className="mt-2 grid grid-cols-5 gap-1">
                {timeline.map((r, i) => (
                  <span key={r.id} className="h-1.5 overflow-hidden rounded-full bg-raised">
                    {s.roles.includes(r.id) && <motion.span className="block h-full origin-left rounded-full bg-hue" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.15 + row * 0.05 + i * 0.12, duration: 0.45 }} />}
                  </span>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-sm text-muted">Each segment is one employer, from 2020 on the left to today on the right.</p>
      {core.length > 0 && <SkillList title="Also on my resume" items={core} />}
      {working.length > 0 && <SkillList title="Working knowledge" items={working} note="Not presented as production experience." />}
    </div>
  );
}

function SkillList({ title, items, note }: { title: string; items: Skill[]; note?: string }) {
  return (
    <div className="mt-5 border-t border-line pt-4">
      <h4 className="font-semibold">{title}</h4>
      {note && <p className="text-sm text-muted">{note}</p>}
      <ul className="mt-2.5 flex flex-wrap gap-2">{items.map((s) => <li key={s.name} className="chip">{s.name}</li>)}</ul>
    </div>
  );
}
