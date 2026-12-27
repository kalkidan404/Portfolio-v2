import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const dataPath = path.join(rootDir, 'src', 'data', 'cvData.json');
const outPath = path.join(rootDir, 'public', 'Kalkidan_Shewit_CV.pdf');

const cv = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 36, bottom: 34, left: 42, right: 42 },
  info: {
    Title: `${cv.name} — CV`,
    Author: cv.name,
    Subject: 'Curriculum Vitae',
  },
});

const stream = fs.createWriteStream(outPath);
doc.pipe(stream);

const INK = '#1F2937';
const MUTED = '#4B5563';
const ACCENT = '#374151';
const RULE = '#D1D5DB';
const PAGE_WIDTH = doc.page.width - doc.page.margins.left - doc.page.margins.right;

function sectionHeading(title) {
  doc.moveDown(0.45);
  doc
    .font('Helvetica-Bold')
    .fontSize(9.5)
    .fillColor(ACCENT)
    .text(title.toUpperCase(), { characterSpacing: 0.8 });
  const y = doc.y + 2;
  doc
    .strokeColor(RULE)
    .lineWidth(0.75)
    .moveTo(doc.page.margins.left, y)
    .lineTo(doc.page.margins.left + PAGE_WIDTH, y)
    .stroke();
  doc.y = y + 5;
}

// Header
doc.font('Helvetica-Bold').fontSize(18).fillColor(INK).text(cv.name);
doc.moveDown(0.1);
doc.font('Helvetica').fontSize(9.5).fillColor(MUTED).text(cv.title);
doc.moveDown(0.2);

const contactLine1 = [cv.contact.email, cv.contact.phone, cv.contact.location].join('  |  ');
const contactLine2 = [
  `LinkedIn: ${cv.contact.linkedin}`,
  `GitHub: ${cv.contact.github}`,
  `Portfolio: ${cv.contact.portfolio}`,
].join('  |  ');

doc.font('Helvetica').fontSize(8.2).fillColor(MUTED).text(contactLine1);
doc.font('Helvetica').fontSize(8.2).fillColor(MUTED).text(contactLine2);

// Professional Profile
sectionHeading('Professional Profile');
doc.font('Helvetica').fontSize(8.8).fillColor(INK).text(cv.profile, {
  lineGap: 1.5,
  align: 'left',
});

// Education
sectionHeading('Education');
for (const edu of cv.education) {
  doc.font('Helvetica-Bold').fontSize(9).fillColor(INK).text(edu.degree, { continued: true });
  doc.font('Helvetica').fontSize(8.5).fillColor(MUTED).text(`  —  ${edu.expectedGraduation}`);
  doc.font('Helvetica').fontSize(8.6).fillColor(MUTED).text(edu.institution);
}

// Technical Skills
sectionHeading('Technical Skills');
for (const group of cv.skills) {
  doc.font('Helvetica-Bold').fontSize(8.5).fillColor(INK).text(`${group.category}: `, { continued: true });
  doc.font('Helvetica').fontSize(8.5).fillColor(MUTED).text(group.items, { lineGap: 1 });
}

// Selected Projects
sectionHeading('Selected Projects');
for (const project of cv.projects) {
  doc.font('Helvetica-Bold').fontSize(8.9).fillColor(INK).text(`${project.name}`, { continued: true });
  doc.font('Helvetica-Oblique').fontSize(8.4).fillColor(MUTED).text(` — ${project.subtitle}`);
  doc.font('Helvetica').fontSize(8.3).fillColor(INK).text(project.summary, { lineGap: 1 });
  doc.font('Helvetica').fontSize(7.9).fillColor(MUTED).text(`Technologies: ${project.stack}`);
  doc.moveDown(0.22);
}

// Community Involvement
sectionHeading('Community Involvement');
for (const item of cv.community) {
  doc.font('Helvetica-Bold').fontSize(8.9).fillColor(INK).text(`${item.organization}`, { continued: true });
  doc.font('Helvetica-Bold').fontSize(8.5).fillColor(MUTED).text(`  |  ${item.role}`);
  doc.font('Helvetica').fontSize(8.4).fillColor(INK).text(item.description, { lineGap: 1 });
}

doc.end();

stream.on('finish', () => {
  console.log(`Generated CV PDF at ${outPath} (${doc.bufferedPageRange().count} page(s))`);
});
