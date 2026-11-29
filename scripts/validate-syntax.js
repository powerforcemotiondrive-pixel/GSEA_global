#!/usr/bin/env node
/**
 * Automated Syntax, Dataset & Manifest Validator for ENAC GSEA Global Student Hub
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const rootDir = path.resolve(__dirname, '..');
const indexPath = path.join(rootDir, 'index.html');
const dataPath = path.join(rootDir, 'data', 'hub-links.js');
const manifestPath = path.join(rootDir, 'imsmanifest.xml');
const nojekyllPath = path.join(rootDir, '.nojekyll');

console.log('🔍 Running Pre-Package Validation for GSEA Global Student Hub...');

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

if (!fs.existsSync(dataPath)) {
  console.error('✗ Error: data/hub-links.js not found!');
  errorCount++;
} else {
  try {
    const dataJs = fs.readFileSync(dataPath, 'utf8');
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

if (!fs.existsSync(manifestPath)) {
  console.error('✗ Error: imsmanifest.xml not found!');
  errorCount++;
} else {
  const manifest = fs.readFileSync(manifestPath, 'utf8');
  const fileMatches = manifest.match(/<file href="([^"]+)"/g) || [];
  let missing = 0;
  for (const m of fileMatches) {
    const rel = m.replace('<file href="', '').replace('"', '');
    if (!fs.existsSync(path.join(rootDir, rel))) {
      console.error(`  ✗ Missing manifest asset: ${rel}`);
      missing++;
      errorCount++;
    }
  }
  if (missing === 0) {
    console.log(`  ✓ Manifest OK: all ${fileMatches.length} files in imsmanifest.xml exist on disk`);
  }
}

if (errorCount > 0) {
  console.error(`\n🚨 Validation Failed: ${errorCount} error(s) detected.`);
  process.exit(1);
}

console.log('✅ All validation checks passed cleanly.\n');
