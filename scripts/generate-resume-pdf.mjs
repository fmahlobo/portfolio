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
  [15, 56, 730, "/F1", "AI Developer & Creator"],
  [11, 56, 708, "/F1", "Johannesburg, ZA - Remote worldwide"],
  [11, 56, 692, "/F1", "fmahlobo91@gmail.com - Open to work"],
  [11, 56, 664, "/F2", "SUMMARY"],
  [11, 56, 646, "/F1", "AI developer & creator building practical AI systems -"],
  [11, 56, 632, "/F1", "privately-run LLMs, fine-tuning, data analytics, API"],
  [11, 56, 618, "/F1", "integration, and web/desktop products. Based in"],
  [11, 56, 604, "/F1", "Johannesburg, ZA, working remotely worldwide."],
  [11, 56, 576, "/F2", "SKILLS"],
  [11, 56, 558, "/F1", "AI & ML: LLMs, Generative AI, Prompt Engineering, RAG,"],
  [11, 72, 544, "/F1", "Model Inference, ML fundamentals, NLP, Computer Vision"],
  [11, 56, 530, "/F1", "Agents & Data: AI Agents, MCP, Automation, Python, Pandas,"],
  [11, 72, 516, "/F1", "Scikit-learn, Data Analytics & Modelling"],
  [11, 56, 502, "/F1", "Systems: Local LLM Deployment, Private Servers, Web &"],
  [11, 72, 488, "/F1", "Desktop Development - Crafts: Git & GitHub, Accessibility"],
  [11, 56, 460, "/F2", "EXPERIENCE"],
  [11, 56, 442, "/F1", "2025 - Present - Web Developer - Self-employed (Remote)"],
  [11, 56, 428, "/F1", "Websites, web apps and integrations for clients."],
  [11, 56, 414, "/F1", "Mar - Jun 2025 - Software Engineer Intern (AI) - GrowX"],
  [11, 56, 400, "/F1", "Private-server LLMs (fintech/e-commerce); agentic workflows."],
  [11, 56, 378, "/F1", "Aug - Nov 2024 - BootCamp Assistant - WeThinkCode"],
  [11, 56, 364, "/F1", "Onboarding support; assisted with Python questions."],
  [11, 56, 336, "/F2", "SERVICES"],
  [11, 56, 318, "/F1", "AI & Automation - Desktop & Web Development - Data Analytics"],
  [11, 56, 304, "/F1", ""],
  [11, 56, 276, "/F2", "CONTACT"],
  [11, 56, 258, "/F1", "fmahlobo91@gmail.com - Johannesburg, ZA - Remote worldwide"],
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
