#!/usr/bin/env node
/**
 * Automated Syntax, Dataset, Manifest & ENAC V2 Design System Validator for ENAC GSEA Global Student Hub
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const rootDir = path.resolve(__dirname, '..');
const indexPath = path.join(rootDir, 'index.html');
const dataPath = path.join(rootDir, 'data', 'hub-links.js');
const manifestPath = path.join(rootDir, 'imsmanifest.xml');
const nojekyllPath = path.join(rootDir, '.nojekyll');

console.log('Running Pre-Package & ENAC V2 Validation for GSEA Global Student Hub...');

let errorCount = 0;

if (!fs.existsSync(nojekyllPath)) {
  console.error('✗ Error: .nojekyll missing from root directory!');
  errorCount++;
} else {
  console.log('  ✓ .nojekyll present');
}

if (!fs.existsSync(indexPath)) {
  console.error('✗ Error: index.html not found at', indexPath);
  process.exit(1);
}

const html = fs.readFileSync(indexPath, 'utf8');
const scriptMatches = [...html.matchAll(/<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/gi)];

if (scriptMatches.length === 0) {
  console.error('✗ Error: No <script> tags found in index.html!');
  process.exit(1);
}

scriptMatches.forEach((m, idx) => {
  const js = m[1].trim();
  if (!js) return;
  try {
    new vm.Script(js, { filename: `index.html [script tag ${idx + 1}]` });
    console.log(`  ✓ Script tag ${idx + 1}: Syntax & AST OK (${js.length} chars)`);
  } catch (err) {
    console.error(`\n❌ SYNTAX ERROR in script tag ${idx + 1}: ${err.message}`);
    errorCount++;
  }
});

let dataJs = '';
if (!fs.existsSync(dataPath)) {
  console.error('✗ Error: data/hub-links.js not found!');
  errorCount++;
} else {
  try {
    dataJs = fs.readFileSync(dataPath, 'utf8');
    const sandbox = { window: {} };
    vm.runInNewContext(dataJs, sandbox, { filename: 'data/hub-links.js' });
    const d = sandbox.window.GSEA_GLOBAL_DATA;
    if (!d || !Array.isArray(d.semesters) || !Array.isArray(d.forums) || !Array.isArray(d.selfStudy)) {
      throw new Error('Missing semesters, forums, or selfStudy arrays in GSEA_GLOBAL_DATA');
    }
    if (/\bfaculty\b/i.test(html + '\n' + dataJs)) {
      throw new Error('Prohibited term "faculty" detected in codebase');
    }
    console.log(`  ✓ Links Dataset OK: ${d.semesters.length} semesters, ${d.forums.length} forums, ${d.selfStudy.length} self-study hubs`);
  } catch (err) {
    console.error(`\n❌ DATASET ERROR in data/hub-links.js: ${err.message}`);
    errorCount++;
  }
}

const requiredV2Assets = [
  'images/enac_rf_logo.png',
  'fonts/ibm-plex-sans-latin-400-normal.woff2',
  'fonts/ibm-plex-sans-latin-500-normal.woff2',
  'fonts/ibm-plex-sans-latin-600-normal.woff2',
  'fonts/ibm-plex-sans-latin-700-normal.woff2',
  'fonts/ibm-plex-mono-latin-400-normal.woff2',
  'fonts/ibm-plex-mono-latin-500-normal.woff2',
  'fonts/ibm-plex-mono-latin-600-normal.woff2'
];

if (!fs.existsSync(manifestPath)) {
  console.error('✗ Error: imsmanifest.xml not found!');
  errorCount++;
} else {
  const manifest = fs.readFileSync(manifestPath, 'utf8');
  const fileMatches = manifest.match(/<file href="([^"]+)"/g) || [];
  const manifestHrefs = fileMatches.map(m => m.replace('<file href="', '').replace('"', ''));
  let missing = 0;
  for (const rel of manifestHrefs) {
    if (!fs.existsSync(path.join(rootDir, rel))) {
      console.error(`  ✗ Missing manifest asset: ${rel}`);
      missing++;
      errorCount++;
    }
  }
  for (const asset of requiredV2Assets) {
    if (!manifestHrefs.includes(asset)) {
      console.error(`  ✗ V2 asset missing from imsmanifest.xml: ${asset}`);
      errorCount++;
    }
  }
  if (missing === 0) {
    console.log(`  ✓ Manifest OK: all ${manifestHrefs.length} files in imsmanifest.xml exist on disk (including 7 fonts + enac_rf_logo.png)`);
  }
}

// ENAC V2 Design System Token Checks across src/ and index.html
const v2Targets = [
  { name: 'index.html', content: html },
  { name: 'src/template.html', content: fs.readFileSync(path.join(rootDir, 'src', 'template.html'), 'utf8') },
  { name: 'src/input.css', content: fs.readFileSync(path.join(rootDir, 'src', 'input.css'), 'utf8') },
  { name: 'src/js/03-core-deck.js', content: fs.readFileSync(path.join(rootDir, 'src', 'js', '03-core-deck.js'), 'utf8') },
  { name: 'src/js/04-card-renderers.js', content: fs.readFileSync(path.join(rootDir, 'src', 'js', '04-card-renderers.js'), 'utf8') },
  { name: 'data/hub-links.js', content: dataJs }
];

const prohibitedChecks = [
  { label: 'rounded-(sm|md|lg|xl|2xl|3xl|full)', regex: /\brounded-(?:sm|md|lg|xl|2xl|3xl|full)\b/g },
  { label: 'font-black / font-extrabold', regex: /\bfont-(?:black|extrabold)\b/g },
  { label: 'prohibited shadow-*', regex: /\b(?:hover:)?shadow-(?:2xs|xs|md|lg|xl|2xl|inner)\b/g },
  { label: 'prohibited motion/blur (hover:-translate-y / animate-pulse / backdrop-blur)', regex: /\b(?:hover:-translate-y|animate-pulse|backdrop-blur)\b/g },
  { label: 'prohibited palette (indigo-* / purple-* / orange-* / emerald-* / bg-blue-600|700)', regex: /\b(?:indigo|purple|orange|emerald)-\d+\b|\bbg-blue-(?:600|700)\b/g },
  { label: 'decorative/flag emoji', regex: /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu }
];

let v2Violations = 0;
for (const target of v2Targets) {
  for (const chk of prohibitedChecks) {
    const matches = target.content.match(chk.regex);
    if (matches && matches.length > 0) {
      console.error(`  ✗ V2 violation in ${target.name} [${chk.label}]: ${matches.slice(0, 5).join(', ')}`);
      v2Violations += matches.length;
      errorCount += matches.length;
    }
  }
}

if (v2Violations === 0) {
  console.log('  ✓ ENAC V2 Design System checks OK: 0 prohibited tokens across src/, data/, and index.html');
}

if (errorCount > 0) {
  console.error(`\nValidation Failed: ${errorCount} error(s) detected.`);
  process.exit(1);
}

console.log('All validation checks passed cleanly.\n');
