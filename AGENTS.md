# ENAC GSEA Global Student Hub — AI Agent Guidelines & Architecture Rules

This repository houses the official **ENAC GSEA Global Student Hub & SCORM 1.2 Package** for ENAC (École Nationale de l'Aviation Civile). It provides students across Semesters 1–4 with one unified cockpit portal to access course materials, course administration, track forums, self-study hubs, global news, culture, and English immersion resources.

---

## 1. System Architecture & Invariant Rules (Permanent)

### A. SCORM 1.2 Strict Offline Self-Containment
- **Zero External Dependencies**: The package must run completely offline within LMS environments (ENAC Moodle / eCampus). Do not use external CDNs for scripts, fonts, icons, or stylesheets.
- **Asset Indexing**: All distributed local assets (HTML, compiled CSS, local data script, images) must be tracked in `imsmanifest.xml`.
- **Packaging Integrity**: Every file listed in `imsmanifest.xml` must exist on disk. Run `npm test` and `npm run package` to validate and build the SCORM `.zip`, Universal `.iso`, and Mac `.dmg`.

### B. Central Links Registry (`data/hub-links.js`) & Moodle Group Filtering
- All semester URLs, admin/timetable URLs, forum links, self-study hubs, news, culture, and immersion resources live cleanly in `data/hub-links.js`.
- External and Moodle URLs must always open with `target="_blank" rel="noopener noreferrer"` so Moodle pages never load trapped inside a SCORM iframe.
- Supports Ribbon semester filtering (`All`, `S1`, `S2`, `S3`, `S4`), `?semester=s1..s4` URL filtering, and Moodle group-locked `window.__GSEA_LOCKED_SEMESTER` builds.

### C. Mandatory Build & Validation Pipeline
- Edit modular source files under `src/` (`src/template.html`, `src/input.css`, `src/js/*.js`) and `data/hub-links.js`—never edit compiled `index.html` directly.
- Run `npm run package` whenever code, links, or content changes to rebuild `index.html`, `output.css`, `CHECKSUMS.sha256`, `GSEA_Global_SCORM.zip`, `GSEA_Global_Offline.iso`, and `GSEA_Global_Mac.dmg`.

### D. Mandatory Pre-Implementation Response & Approval Gate
- ALL questions, requests, or suggested modifications from the user require a thorough review, report, and recommendation **BEFORE** implementing changes, concluding with a **Proceed (`PX`) / Ignore / Adjust** prompt.
- **Tiered On-Demand Detail Protocol (Default Ultra-Concise)**: Default to brief 1–3 line confirmations for routine actions and builds unless more detail is requested.

### E. Plain English & Global B2 Accessibility (Zero Academic Jargon & No 'Faculty')
- All instructions must use clear, simple, plain B2 English.
- **Strict Prohibition of the Term 'Faculty'**: Never use `"faculty"` across any UI labels, headings, documentation, or responses. Use `"Teachers"`, `"Teaching Team"`, `"Teaching Staff"`, or `"Course Administration"`.
- **Semester 3 Terminology**: Never use `"Aeronautical English"` in Semester 3; always use **`Technical English`** or **`AT`**.

### F. Visual & UI Chassis Parity
- Maintain the **690px Fixed-Height Split-Screen Cockpit Deck** architecture (`src/input.css` + `src/template.html`) with uniform 1px borders (`border-slate-200`), zero `border-l-4` left stripes, and zero decorative emojis.

### G. Static Deployment Guard & Atomic Commit/Push
- Keep `.nojekyll` permanently in the repository root for GitHub Pages.
- Whenever instructed to `"Commit"` or `"Commit changes"`, execute `git commit` AND `git push origin main` together in one step after passing `npm test`.
- Zero student PII anywhere in Git files or chat history.
- Authorship attributed to **Phil PARRIS** (Département LH / LAN) cleanly under the hood (`<meta>`, `COPYRIGHT.md`, `CHECKSUMS.sha256`).

### H. Automated Project Backups (`backup1`–`backup3`, `backupt`, `backupg`, `backupl`, `backups` & `backup all`)
- **`backup1` / `backup2` / `backup3`**: Backs up `GSEA_semester_1`, `GSEA_semester_2`, or `GSEA_semester_3` into `/Users/philparris/Documents/moodle_backups/<project>/`.
- **`backupt` (`backup teachers`)**: Backs up `GSEA_teachers` into `/Users/philparris/Documents/moodle_backups/GSEA_teachers/`.
- **`backupg` (`backup global`)**: Backs up `GSEA_Global` into `/Users/philparris/Documents/moodle_backups/GSEA_global/`.
- **`backupl` (`backup lexis`)**: Backs up `GSEA_aero_lexis` into `/Users/philparris/Documents/moodle_backups/GSEA_aero_lexis/`.
- **`backups` (`backup studio`)**: Backs up `GSEA_studio` into `/Users/philparris/Documents/moodle_backups/GSEA_studio/`.
- **`backup all`**: Runs `npm run backup:all` (or `node scripts/backup.js all`) to bundle dated archives across all seven active hubs into `/Users/philparris/Documents/moodle_backups/<project>/` and confirms their file paths and sizes.

### I. Sandbox Safe-Testing Protocol (`sandbox` Trigger)
- **`sandbox <idea>` Trigger**: Exploratory visual, colour, layout, and cross-hub navigation experiments must NEVER modify live hub production files, `index.html`, or SCORM/ISO/DMG packages.
  - Visual, theme, and cross-hub navigation experiments are implemented strictly in `GSEA_Global/moodle-preview.html` (excluded from `imsmanifest.xml`) and pushed only to `GSEA_global` for safe live review at `https://powerforcemotiondrive-pixel.github.io/GSEA_global/moodle-preview.html`.
  - Deep single-hub content or logic experiments are staged on a standalone preview file or local Git branch, leaving `main` untouched.
- **Promotion Gate**: Only after explicit user review and approval (`PX` / *"apply to live"*) are approved changes ported into the real hub source files, rebuilt (`npm run package`), and pushed.
