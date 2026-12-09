#!/usr/bin/env node
/**
 * Validates store-listing short/SEO lengths and syncs README.<locale>.md from store-listing bodies.
 * Run: node scripts/sync-i18n.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const listingDir = path.join(root, 'store-listing');

const SHORT_MAX = 300;
const SEO_MIN = 145;
const SEO_MAX = 155;

function section(text, headingPrefix) {
  // README is the last section and itself contains ## headings, so take it through EOF.
  if (headingPrefix === 'README') {
    const re = /^## README[^\n]*\n+([\s\S]*)$/m;
    return text.match(re)?.[1]?.trim() ?? '';
  }
  const re = new RegExp(`^## ${headingPrefix}[^\\n]*\\n+([\\s\\S]*?)(?=\\n## )`, 'm');
  return text.match(re)?.[1]?.trim() ?? '';
}

function parseListing(text) {
  return {
    title: section(text, 'Title'),
    short: section(text, 'Short description'),
    seo: section(text, 'SEO description'),
    readme: section(text, 'README'),
  };
}

let failed = false;
const skip = new Set(['README.md']);
for (const file of fs.readdirSync(listingDir).filter((f) => f.endsWith('.md') && !skip.has(f))) {
  const locale = file.replace(/\.md$/, '');
  const raw = fs.readFileSync(path.join(listingDir, file), 'utf8');
  const { short, seo, readme } = parseListing(raw);
  if (short.length > SHORT_MAX) {
    console.error(`${file}: short description ${short.length} chars (max ${SHORT_MAX})`);
    failed = true;
  }
  if (seo && (seo.length < SEO_MIN || seo.length > SEO_MAX)) {
    console.warn(`${file}: SEO description ${seo.length} chars (target ${SEO_MIN}–${SEO_MAX})`);
  }
  if (!readme) {
    console.error(`${file}: missing ## README section`);
    failed = true;
  }
  const readmePath = path.join(root, `README.${locale}.md`);
  fs.writeFileSync(readmePath, `${readme}\n`);
  console.log(`OK ${locale} → README.${locale}.md`);
}

if (failed) process.exit(1);
console.log('All store listings validated.');