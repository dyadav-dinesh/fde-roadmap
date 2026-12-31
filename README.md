# Storage → FDE · AI Engineering Logbook

A personal, tickable roadmap from storage engineering (ONTAP, StorageGRID, Linux, networking, Palo Alto) to a **Forward Deployed Engineer / Applied AI** role by mid-2028.

![Timeline](assets/img/timeline.png)

## What's inside

| Section | What you track |
|---|---|
| **This week** | The next 5–10 items from the plan, the next milestone, and whether you are on track, ahead or behind |
| **01 · Current role (MUS)** | Day-to-day upgrade work, the MUS Upgrade Recommendation app, the Python + Linux base plan, NetApp courses in progress, and what's already achieved |
| **02 · Phases** | 7 phases with roll-up progress |
| **03 · Levels 0–15** | 151 modules with tickable topics, a build project per level, an FDE timeline window, a storage-flavoured twist, free resources and notes |
| **04 · Portfolio** | 8 FDE projects, each with a definition-of-done checklist |
| **05 · NetApp AI certs** | The AI Solutions Associate path (NS0-230) and the NS0-901 AI Expert domains and objectives |
| **06 · Platform** | Cloud, Kubernetes + Trident, IaC, observability and front end (FDE Phase 2) |
| **07 · Customer** | Discovery, scoping, demos and objections, spread across FDE Phases 1–5 |

That's **1,295 checkable items**: 1,109 core and 186 optional. Progress bars, level status and the hero artwork update as you tick.

The optional items are Levels 12 (Multimodal AI) and 13 (Fine-Tuning), plus the voice or multimodal build in Level 14. You can tick them, but they don't count towards level, phase or overall progress.

## Publish on GitHub Pages (5 minutes)

1. Create a new **public** repository on GitHub, for example `fde-roadmap`.
2. Upload **the contents of this folder**, so that `index.html` sits at the repo root. On the web: **Add file → Upload files**, drag everything in, then **Commit**.
3. Go to **Settings → Pages**. Under *Build and deployment*, set **Source: Deploy from a branch**, **Branch: `main` / `(root)`**, and click **Save**.
4. After about a minute your site is live at `https://<your-username>.github.io/fde-roadmap/`.

The `.nojekyll` file tells GitHub to serve the files as they are. No build step is needed.

Using the command line instead:
```bash
git init && git add . && git commit -m "Initial roadmap"
git branch -M main
git remote add origin https://github.com/<your-username>/fde-roadmap.git
git push -u origin main
```

## How progress is saved

- **Ticks and notes are saved automatically in your browser** (localStorage). Nothing is sent anywhere.
- **Export** downloads `progress-YYYY-MM-DD.json`. **Import** loads it back, for example on a new laptop or phone.
- **Publish your progress publicly:** export, rename the file to `progress.json`, and replace the one in the repo. Visitors (and your own fresh browsers) start from that file. Once you tick something in a browser, that browser's own saved progress takes over.
- **Reset** (in the footer) clears this browser only. Export first if you want a backup.

## Customise

- All content lives in `assets/js/data.js`. You can edit text, add items or change dates there.
- **Keep the `id` values stable.** Saved progress is keyed by item id, so renaming an id resets that item's tick. Add new items with new ids at the end of a list.
- **This week** uses the dates in `schedule` in `data.js`. Each entry has a start, an end and the levels (`L4`), projects (`P2`) or track groups (`cert.901.d1`) it covers. If you move dates there, update the level's `fde` text too. Anything not listed there has no date and never counts as behind.
- To make a level or module optional, add `"optional": true` to it. Remove the line to count it again.
- Colours and fonts are CSS variables at the top of `assets/css/style.css`.
- For a proper social-media preview, change the `og:image` URL in `index.html` to the full URL, e.g. `https://<your-username>.github.io/fde-roadmap/assets/img/og-image.png`.

## Before you publish: confidentiality check

This is a public site. Keep to role-level descriptions only: **no customer names, hostnames, serial numbers, AutoSupport content, or internal NetApp material**. Review the "Current role" items and your notes before every push, and check NetApp's policies on describing internal tools publicly.

## Files

```
index.html                 page shell
assets/css/style.css       design system ("engineering logbook")
assets/js/data.js          all roadmap content (edit me)
assets/js/app.js           rendering, saving, search/filter, export/import
assets/js/art.js           seeded generative hero art (grows with progress)
assets/img/timeline.png    phase timeline (used above)
assets/img/og-image.png    social preview image
progress.json              published progress (replace with your export)
docs/design-philosophy.md  the visual idea behind the artwork
```

## Keyboard

Press `/` to jump to search. Use **To do / Done** to filter, and **Expand all** to open everything (handy for printing to PDF).
