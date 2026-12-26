// Generates public/*.pdf and public/*.docx from content/. Needs Chrome or Edge (or set CHROME_PATH).
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { AlignmentType, BorderStyle, Document, ExternalHyperlink, LevelFormat, Packer, Paragraph, TabStopType, TextRun } from "docx";
import { additionalSkills, education, profile, resumeSkills, roles } from "../content/profile.ts";
import { projects } from "../content/projects.ts";

const root = join(import.meta.dirname, "..");
const headline = [profile.title, ...profile.focus].join(" | ");
const links = [
  { text: profile.email, url: `mailto:${profile.email}` },
  { text: profile.phone, url: `tel:${profile.phone.replace(/\s/g, "")}` },
  { text: profile.linkedin.replace("https://www.", ""), url: profile.linkedin },
  { text: profile.github.replace("https://", ""), url: profile.github },
];
const skills = [...resumeSkills, { group: "Working knowledge", items: additionalSkills }];
const projectLines = projects.map((p) => ({ name: `${p.name} (${roles.find((r) => r.id === p.role)!.short})`, text: p.summary, tech: [...p.stack.frontend, ...p.stack.backend, ...p.stack.database, ...p.stack.cloud].join(", ") }));

/* ---------- PDF ---------- */
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const contact = (list: typeof links) => list.map((l) => `<a href="${l.url}">${esc(l.text)}</a>`).join(" | ");
const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>${esc(profile.name)} - ${esc(profile.title)}</title><style>
@page{size:A4;margin:15mm 17mm}
body{font:10.5pt/1.42 Calibri,"Segoe UI",Arial,sans-serif;color:#1b2233;margin:0;font-variant-ligatures:none}
h1{font-size:25pt;line-height:1.1;margin:0;color:#101a3a}
.head{font-size:12.5pt;font-weight:600;color:#4338ca;margin:3pt 0 4pt}
a{color:inherit;text-decoration:none}
h2{font-size:12.5pt;color:#4338ca;margin:13pt 0 5pt;padding-bottom:2pt;border-bottom:1pt solid #c9cfe6;break-after:avoid}
h3{font-size:11.5pt;margin:0;color:#101a3a}
p{margin:0}.row{display:flex;justify-content:space-between;gap:12pt;break-after:avoid}
.role{margin-top:9pt;break-inside:avoid}h2+.role{margin-top:0}.org{color:#48526e;break-after:avoid}
ul{margin:3pt 0 0;padding-left:14pt}li{margin-bottom:2pt}.sk{margin-bottom:2.5pt}.pr{margin-bottom:5pt;break-inside:avoid}.muted{color:#48526e}
</style><h1>${esc(profile.name)}</h1><p class="head">${esc(headline)}</p>
<p>${esc(profile.location)} | ${contact(links.slice(0, 2))}</p><p>${contact(links.slice(2))}</p>
<h2>Professional Summary</h2><p>${esc(profile.summary)}</p>
<h2>Technical Skills</h2>${skills.map((s) => `<p class="sk"><b>${esc(s.group)}:</b> ${esc(s.items.join(", "))}</p>`).join("")}
<h2>Professional Experience</h2>${roles.map((r) => `<div class="role"><div class="row"><h3>${esc(r.title)}</h3><span>${r.start} - ${r.end}</span></div><p class="org">${esc(r.company)}, ${esc(r.location)}</p><ul>${r.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>`).join("")}
<h2>Key Projects</h2>${projectLines.map((p) => `<div class="pr"><p><b>${esc(p.name)}:</b> ${esc(p.text)}</p><p class="muted">Technologies: ${esc(p.tech)}</p></div>`).join("")}
<h2>Education</h2>${education.map((e) => `<div class="row"><p><b>${esc(e.award)}</b>, ${esc(e.school)} (${esc(e.result)})</p><span>${e.year}</span></div>`).join("")}
</html>`;

const browser = [process.env.CHROME_PATH, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find((p) => p && existsSync(p));
if (!browser) throw new Error("Chrome or Edge not found. Set CHROME_PATH.");
const temp = mkdtempSync(join(tmpdir(), "resume-"));
try {
  const page = join(temp, "resume.html");
  writeFileSync(page, html);
  execFileSync(browser, ["--headless", "--disable-gpu", `--user-data-dir=${join(temp, "profile")}`, "--no-pdf-header-footer", `--print-to-pdf=${join(root, "public", profile.resumePdf)}`, pathToFileURL(page).href], { stdio: "ignore", timeout: 60_000 });
} finally {
  rmSync(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}

/* ---------- DOCX ---------- */
const accent = "4338CA", dark = "101A3A", grey = "48526E";
const width = 11906 - 2 * 964;
const heading = (text: string) => new Paragraph({ heading: "Heading1", text });
const split = (left: TextRun[], right: string, extra = {}) => new Paragraph({ tabStops: [{ type: TabStopType.RIGHT, position: width }], children: [...left, new TextRun({ text: `\t${right}` })], ...extra });
const docLinks = (list: typeof links) => list.flatMap((l, i) => [...(i ? [new TextRun(" | ")] : []), new ExternalHyperlink({ link: l.url, children: [new TextRun(l.text)] })]);
const doc = new Document({
  creator: profile.name, title: `${profile.name} - ${profile.title}`, description: "Resume",
  styles: {
    default: {
      document: { run: { font: "Calibri", size: 21, color: "1B2233" }, paragraph: { spacing: { line: 264, lineRule: "auto" } } },
      title: { run: { font: "Calibri", size: 50, bold: true, color: dark }, paragraph: { spacing: { before: 0, after: 40, line: 240, lineRule: "auto" }, keepNext: true } },
      heading1: { run: { font: "Calibri", size: 25, bold: true, color: accent }, paragraph: { spacing: { before: 240, after: 90 }, keepNext: true, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "C9CFE6", space: 2 } } } },
      heading2: { run: { font: "Calibri", size: 23, bold: true, color: dark }, paragraph: { spacing: { before: 150, after: 0 }, keepNext: true } },
    },
  },
  numbering: { config: [{ reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 220 } } } }] }] },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 850, bottom: 850, left: 964, right: 964 } } },
    children: [
      new Paragraph({ heading: "Title", text: profile.name }),
      new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: headline, bold: true, size: 25, color: accent })] }),
      new Paragraph({ children: [new TextRun(`${profile.location} | `), ...docLinks(links.slice(0, 2))] }),
      new Paragraph({ children: docLinks(links.slice(2)) }),
      heading("Professional Summary"), new Paragraph(profile.summary),
      heading("Technical Skills"),
      ...skills.map((s) => new Paragraph({ spacing: { after: 50 }, children: [new TextRun({ text: `${s.group}: `, bold: true }), new TextRun(s.items.join(", "))] })),
      heading("Professional Experience"),
      ...roles.flatMap((r) => [
        new Paragraph({ heading: "Heading2", tabStops: [{ type: TabStopType.RIGHT, position: width }], children: [new TextRun(r.title), new TextRun({ text: `\t${r.start} - ${r.end}`, bold: false, size: 21, color: "1B2233" })] }),
        new Paragraph({ keepNext: true, spacing: { after: 50 }, children: [new TextRun({ text: `${r.company}, ${r.location}`, color: grey })] }),
        ...r.bullets.map((b, i) => new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 40 }, keepNext: i < r.bullets.length - 1, children: [new TextRun(b)] })),
      ]),
      heading("Key Projects"),
      ...projectLines.flatMap((p) => [
        new Paragraph({ keepNext: true, children: [new TextRun({ text: `${p.name}: `, bold: true }), new TextRun(p.text)] }),
        new Paragraph({ spacing: { after: 90 }, children: [new TextRun({ text: `Technologies: ${p.tech}`, color: grey })] }),
      ]),
      heading("Education"),
      ...education.map((e) => split([new TextRun({ text: e.award, bold: true }), new TextRun(`, ${e.school} (${e.result})`)], e.year)),
    ],
  }],
});
writeFileSync(join(root, "public", profile.resumeDocx), await Packer.toBuffer(doc));
console.log("Resume PDF and DOCX written to public/");
