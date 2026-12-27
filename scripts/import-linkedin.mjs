import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const targetPath = path.join(rootDir, 'src', 'knowledge', 'data', 'linkedinPosts.json');

function parseCsv(content) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < content.length; i += 1) {
    const ch = content[i];
    const next = content[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
      i += 1;
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((cols) => {
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = (cols[idx] || '').trim();
    });
    return obj;
  });
}

function extractTopics(text) {
  const keywords = [
    'python', 'javascript', 'typescript', 'react', 'flask', 'fastapi', 'node',
    'postgresql', 'prisma', 'machine learning', 'ai', 'deep learning', 'pytorch',
    'scikit-learn', 'data science', 'system design', 'accessibility', 'treehouse',
    'tera', 'hobbyroom', 'hobbyhouse', 'campus business hub', 'makingvillage',
    'kindred', 'athena nexus', 'information systems',
  ];
  const lower = text.toLowerCase();
  return keywords.filter((kw) => lower.includes(kw));
}

function normalizeRecord(raw, approveByDefault) {
  const text = raw.ShareCommentary || raw.text || raw.content || '';
  const date = raw.Date || raw.date || raw.publishedAt || '';
  const url = raw.ShareLink || raw.url || '';
  if (!text.trim()) return null;

  const id = crypto
    .createHash('sha1')
    .update(`${date}|${url}|${text.slice(0, 120)}`)
    .digest('hex')
    .slice(0, 12);

  return {
    id: `li-${id}`,
    date,
    url,
    text: text.trim(),
    sharedUrl: raw.SharedUrl || raw.sharedUrl || null,
    mediaUrl: raw.MediaUrl || raw.mediaUrl || null,
    topics: Array.isArray(raw.topics) ? raw.topics : extractTopics(text),
    sourceId: 'linkedin-export',
    publicApproved:
      typeof raw.publicApproved === 'boolean' ? raw.publicApproved : approveByDefault,
  };
}

const args = process.argv.slice(2);
const approveByDefault = args.includes('--approve');
const inputFile = args.find((a) => !a.startsWith('--'));

if (!inputFile) {
  console.error('Usage: node scripts/import-linkedin.mjs <Shares.csv|posts.json> [--approve]');
  process.exit(1);
}

const resolvedInput = path.resolve(process.cwd(), inputFile);
if (!fs.existsSync(resolvedInput)) {
  console.error(`Input file not found: ${resolvedInput}`);
  process.exit(1);
}

const rawContent = fs.readFileSync(resolvedInput, 'utf8');
const rawRecords = resolvedInput.endsWith('.json')
  ? JSON.parse(rawContent)
  : parseCsv(rawContent);

const existing = JSON.parse(fs.readFileSync(targetPath, 'utf8'));
const byId = new Map((existing.posts || []).map((p) => [p.id, p]));

let added = 0;
for (const rec of Array.isArray(rawRecords) ? rawRecords : rawRecords.posts || []) {
  const normalized = normalizeRecord(rec, approveByDefault);
  if (!normalized) continue;
  if (!byId.has(normalized.id)) {
    added += 1;
  }
  byId.set(normalized.id, { ...byId.get(normalized.id), ...normalized });
}

const merged = Array.from(byId.values()).sort((a, b) =>
  String(b.date).localeCompare(String(a.date))
);

fs.writeFileSync(
  targetPath,
  JSON.stringify(
    {
      schemaVersion: 1,
      status: merged.length > 0 ? 'imported' : 'awaiting_authorized_export',
      lastImportedAt: new Date().toISOString(),
      note: 'Only posts with publicApproved: true are retrieved by the public portfolio assistant.',
      posts: merged,
    },
    null,
    2
  )
);

console.log(`Imported ${added} new post(s). Total stored: ${merged.length}.`);
