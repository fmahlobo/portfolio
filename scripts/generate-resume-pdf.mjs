/**
 * Generates public/resume.pdf — a clean one-page resume PDF (no deps).
 * Run:  node scripts/generate-resume-pdf.mjs
 * To use a real resume instead, just drop Fortunate's PDF at public/resume.pdf
 * (it will be overwritten only if you re-run this script).
 * Keep the text below in sync with src/lib/site.ts.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outPath = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "resume.pdf");

function esc(s) {
  return s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

// [font size, x, y, text] — Helvetica (/F1) and Helvetica-Bold (/F2)
const lines = [
  [26, 56, 756, "/F2", "Fortunate T Mahlobo"],
  [15, 56, 730, "/F1", "Developer & Creator"],
  [11, 56, 708, "/F1", "Johannesburg, ZA - Remote worldwide"],
  [11, 56, 692, "/F1", "fmahlobo@gmail.com - Open to work"],
  [11, 56, 664, "/F2", "SUMMARY"],
  [11, 56, 646, "/F1", "Developer & creator building websites and web applications with"],
  [11, 56, 632, "/F1", "React and Next.js - fast, accessible, and maintainable - for teams"],
  [11, 56, 618, "/F1", "hiring full-time and clients shipping projects. Based in"],
  [11, 56, 604, "/F1", "Johannesburg, ZA, working remotely worldwide."],
  [11, 56, 576, "/F2", "SKILLS"],
  [11, 56, 558, "/F1", "Frontend: TypeScript, JavaScript, React, Next.js, Tailwind CSS,"],
  [11, 72, 544, "/F1", "Responsive design"],
  [11, 56, 530, "/F1", "Backend & tools: Node.js, REST APIs, Git & GitHub, SQL basics,"],
  [11, 72, 516, "/F1", "Testing, Vercel"],
  [11, 56, 502, "/F1", "Craft: Accessibility (WCAG), Editorial typography, Performance,"],
  [11, 72, 488, "/F1", "Clean, documented code"],
  [11, 56, 460, "/F2", "EXPERIENCE"],
  [11, 56, 442, "/F1", "Present - Developer & Creator - Open to work, Remote worldwide"],
  [11, 56, 428, "/F1", "Building web applications and websites for clients and teams."],
  [11, 56, 414, "/F1", "Available for full-time roles and freelance projects."],
  [11, 56, 392, "/F1", "Johannesburg, ZA - Independent developer, Self-employed"],
  [11, 56, 378, "/F1", "Design-to-code builds, frontend engineering and API integrations"],
  [11, 56, 364, "/F1", "- shipped with a focus on clarity, accessibility and speed."],
  [11, 56, 336, "/F2", "SERVICES"],
  [11, 56, 318, "/F1", "Web applications - Websites for clients - Frontend engineering"],
  [11, 56, 304, "/F1", "for teams (contract or full-time)."],
  [11, 56, 276, "/F2", "CONTACT"],
  [11, 56, 258, "/F1", "fmahlobo@gmail.com - Johannesburg, ZA - Remote worldwide"],
];

const stream = lines
  .map(([, x, y, font, text]) => `BT ${font} 11 Tf 1 0 0 1 ${x} ${y} Tm (${esc(text)}) Tj ET`.replace(/(\/F[12]) 11 Tf/, (m, f) => {
    const size = lines.find((l) => l[3] === f && l[4] === text)?.[0] ?? 11;
    return `${f} ${size} Tf`;
  }))
  .join("\n");

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>",
  `<< /Length ${Buffer.byteLength(stream, "latin1")} >>\nstream\n${stream}\nendstream`,
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
];

let pdf = "%PDF-1.4\n";
const offsets = [];
objects.forEach((body, i) => {
  offsets.push(Buffer.byteLength(pdf, "latin1"));
  pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
});
const xrefPos = Buffer.byteLength(pdf, "latin1");
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (const off of offsets) {
  pdf += `${String(off).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;

writeFileSync(outPath, pdf, "latin1");
console.log(`Wrote ${outPath} (${Buffer.byteLength(pdf, "latin1")} bytes)`);
