// One-page, single-column, ATS-friendly résumé (US Letter). Real text, standard fonts,
// standard section names, reverse-chronological. Every statement comes from the published portfolio.
import PDFDocument from 'pdfkit';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';

const output = fileURLToPath(new URL('../public/CV_Cris_Alvarado.pdf', import.meta.url));
const M = 42;
const doc = new PDFDocument({
  size: 'LETTER',
  margins: {top: 38, bottom: 34, left: M, right: M},
  info: {
    Title: 'Cristian Alvarado - Software Engineer (Applied AI, Developer Tooling, Backend)',
    Author: 'Cristian Alvarado',
    Subject: 'Résumé',
    Keywords: 'Software Engineer, Applied AI, AI agents, MCP, Model Context Protocol, LLM, Go, TypeScript, Node.js, Java, Python, React, Cloudflare Workers, AWS, GCP, Kubernetes, Terraform, CI/CD, Machine Learning',
  },
});
const stream = fs.createWriteStream(output);
doc.pipe(stream);

const ink = '#111111', muted = '#4a4a4a', rule = '#9a9a9a';
const W = doc.page.width - M * 2;
const BODY = 9.6, GAP = 1.6;

function section(title) {
  doc.moveDown(0.55);
  doc.font('Helvetica-Bold').fontSize(10.2).fillColor(ink).text(title.toUpperCase(), M, doc.y, {characterSpacing: 0.8});
  const y = doc.y + 1.5;
  doc.moveTo(M, y).lineTo(M + W, y).lineWidth(0.6).strokeColor(rule).stroke();
  doc.y = y + 4;
}

// Left: bold title + regular org; right: dates (same baseline).
function role(title, org, dates, place) {
  const y = doc.y;
  doc.font('Helvetica').fontSize(9.4);
  const dw = doc.widthOfString(dates);
  doc.font('Helvetica-Bold').fontSize(10.2).fillColor(ink).text(title, M, y, {continued: true, width: W - dw - 14});
  doc.font('Helvetica').fillColor(ink).text(`  |  ${org}${place ? `, ${place}` : ''}`, {continued: false});
  const after = doc.y;
  doc.font('Helvetica').fontSize(9.4).fillColor(muted).text(dates, M + W - dw, y + 0.6, {width: dw + 1, lineBreak: false});
  doc.y = Math.max(after, y + 12.5);
}

function bullet(text) {
  const y = doc.y + 0.8;
  doc.font('Helvetica').fontSize(BODY).fillColor(ink);
  doc.text('•', M + 4, y, {lineBreak: false, width: 8});
  doc.text(text, M + 14, y, {width: W - 14, lineGap: GAP});
}

function para(text) {
  doc.font('Helvetica').fontSize(BODY).fillColor(ink).text(text, M, doc.y + 0.5, {width: W, lineGap: GAP});
}

// Bold label followed by regular text on one paragraph.
function labeled(label, text) {
  doc.font('Helvetica-Bold').fontSize(BODY).fillColor(ink).text(`${label}: `, M, doc.y + 0.8, {continued: true, width: W, lineGap: GAP});
  doc.font('Helvetica').text(text, {lineGap: GAP});
}

// Header
doc.font('Helvetica-Bold').fontSize(21).fillColor(ink).text('CRISTIAN ALVARADO', M, doc.y, {width: W, align: 'center', characterSpacing: 1.2});
doc.moveDown(0.15);
doc.font('Helvetica').fontSize(10.6).fillColor(ink).text('Software Engineer  |  Applied AI, Developer Tooling & Backend', {width: W, align: 'center'});
doc.moveDown(0.25);
doc.font('Helvetica').fontSize(9).fillColor(muted).text('Pereira, Colombia (UTC-5)  |  Open to remote roles & contract work  |  Spanish (native), English (B2)', {width: W, align: 'center'});
doc.moveDown(0.15);
const links = [
  ['linkedin.com/in/crisalvarado-ingeniero', 'https://www.linkedin.com/in/crisalvarado-ingeniero/'],
  ['github.com/kthyon', 'https://github.com/kthyon'],
  ['kthyon.github.io/portafolio', 'https://kthyon.github.io/portafolio/'],
];
const sep = '   |   ';
doc.font('Helvetica').fontSize(9);
const lineText = links.map(l => l[0]).join(sep);
let x = M + (W - doc.widthOfString(lineText)) / 2;
const ly = doc.y;
links.forEach(([label, url], i) => {
  const w = doc.widthOfString(label);
  doc.fillColor(ink).text(label, x, ly, {lineBreak: false, width: w + 1});
  doc.link(x, ly, w, 10, url);
  x += w;
  if (i < links.length - 1) { doc.fillColor(muted).text(sep, x, ly, {lineBreak: false, width: doc.widthOfString(sep) + 1}); x += doc.widthOfString(sep); }
});
doc.y = ly + 11;

section('Summary');
para('Software Engineer at Mercado Libre building AI agents, MCP servers and developer tooling used daily by engineers at Mercado Pago, plus backend services and product interfaces for a fintech platform in 6 Latin American markets. 6+ years shipping production software. Built and run an LLM assistant on Cloudflare Workers AI with grounding, rate limiting and a fallback, at $0 cost. Machine Learning and Deep Learning instructor.');

section('Skills');
labeled('AI & ML', 'AI agents, Model Context Protocol (MCP), reusable agent skills, LLM grounding & prompt design, Workers AI (Llama 3.3 70B), streaming responses, Machine Learning, Deep Learning');
labeled('Languages & frameworks', 'Go, TypeScript, JavaScript, Python, Java, Node.js, React, Three.js');
labeled('Cloud & delivery', 'AWS, GCP, Cloudflare Workers, Kubernetes, Terraform, CI/CD, GitHub Actions, observability');
labeled('Data & integrations', 'SQL (SQLite / Cloudflare D1), REST APIs, Jira and Slack integrations, workflow automation');

section('Experience');
role('Software Engineer', 'Mercado Libre (Mercado Pago)', 'Dec 2023 - Present', 'Remote');
bullet('Built AI agents, MCP servers and reusable skills integrated into engineering workflows, used by ~20 engineers and saving ~2 hours per week each.');
bullet('Automated cross-system user onboarding, connecting Jira requests, Slack communication and internal application access into one flow for users across Latin America.');
bullet('Implemented Mercado Pago landing pages and Developers site sections as part of the engineering team.');
bullet('Develop backend services in Go, Node.js and Java and product interfaces in React and TypeScript, working with databases and CI/CD.');
doc.moveDown(0.35);
role('ML & Deep Learning Instructor', 'Universidad Tecnológica de Pereira (UTP)', 'Sep - Oct 2025; Sep 2026 - Present');
bullet('Teach the ML and Deep Learning modules of the Data Science diploma: regression, classification, clustering, dimensionality reduction and computer vision.');
bullet('Created Nexo, the interactive teaching tool used in class, moving each topic from a visual explanation to a hands-on Colab notebook.');
doc.moveDown(0.35);
role('Software Engineering Instructor & Speaker', 'CIAF Educación Superior', 'Jan - Dec 2023');
bullet('Taught programming logic, software architecture, agile methods and project management across multiple program levels.');
doc.moveDown(0.35);
role('Software Engineer', 'Universidad Tecnológica de Pereira (UTP)', 'Sep 2020 - Oct 2023');
bullet('Led development of a modular CRM for institutional relationship management.');
bullet('Redesigned academic application interfaces for better usability; developed and supported institutional software.');

section('Projects');
role('AI Profile Assistant', 'Cloudflare Workers AI, Llama 3.3 70B, React', 'Live on portfolio');
bullet('Streaming LLM assistant grounded in my published profile, built on a $0 budget: Cloudflare Worker with origin allowlist, per-IP rate limiting and token caps.');
bullet('Caught the model crediting a metric to the wrong project during testing; fixed it with explicit attribution rules and lower temperature. Falls back to a local bilingual retrieval engine on errors or quota limits.');
doc.moveDown(0.35);
role('Nexo', 'JavaScript, Three.js, Python / Colab, Cloudflare D1', 'Teaching platform');
bullet('Interactive ML learning platform with an authenticated records API, server-side role checks, relational persistence and retry of pending local changes when connectivity returns.');

section('Education');
role('Software Engineering (Ingeniería de Software)', 'CIAF Educación Superior, Pereira, Colombia', 'Dec 2022');

doc.end();
await new Promise((resolve, reject) => { stream.on('finish', resolve); stream.on('error', reject); });
console.log('Resume generated');
