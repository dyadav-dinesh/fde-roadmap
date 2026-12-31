/* ==========================================================================
   Logbook app: renders window.ROADMAP, tracks ticks + notes in localStorage,
   export/import JSON, search + filter, progress roll-ups, art redraw.
   No framework, no build step: works on GitHub Pages or straight from disk.
   ========================================================================== */
(function () {
  "use strict";
  const D = window.ROADMAP;
  const KEY = "fde-logbook-v1";
  const TARGET = new Date("2028-06-30T00:00:00");
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "html") n.innerHTML = v;
      else if (k === "style") n.setAttribute("style", v);
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const k of kids.flat()) if (k != null) n.append(k.nodeType ? k : document.createTextNode(k));
    return n;
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PH = Object.fromEntries(D.phases.map((p, i) => [p.id, { ...p, i }]));
  const phColor = id => `var(--ph-${id})`;

  /* ---------------- state ---------------- */
  let state = load(), canSave = true;
  function blank() { return { v: 1, checked: {}, notes: {}, updated: null }; }
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.checked) return Object.assign(blank(), s); } catch (e) { }
    return null;
  }
  function save() {
    state.updated = new Date().toISOString();
    try { localStorage.setItem(KEY, JSON.stringify(state)); canSave = true; } catch (e) { canSave = false; toast("Could not save: storage is full or blocked"); }
    const dot = $("#saveDot"); dot.classList.remove("pulse"); void dot.offsetWidth; dot.classList.add("pulse");
    stampSaved();
  }
  // Apply one change on top of what is stored right now, so another open tab is never overwritten.
  // If the last save failed, storage is out of date: keep working from memory instead.
  function commit(change) {
    const stored = canSave && load();
    if (stored) state = stored;
    change(state); save();
  }
  function stampSaved() {
    $("#lastSaved").textContent = state.updated ? "Last saved " + new Date(state.updated).toLocaleString() : "Not saved yet";
  }

  /* ---------------- notes (saved shortly after typing stops, or at once when leaving) ---------------- */
  const pendingNotes = new Map();       // level id -> textarea with unsaved text
  let noteTimer = null;
  function queueNote(id, area) { pendingNotes.set(id, area); clearTimeout(noteTimer); noteTimer = setTimeout(flushNotes, 400); }
  function flushNotes() {
    clearTimeout(noteTimer); if (!pendingNotes.size) return;
    commit(s => pendingNotes.forEach((area, id) => { s.notes[id] = area.value; }));
    pendingNotes.clear();
  }
  function dropPendingNotes() { clearTimeout(noteTimer); pendingNotes.clear(); }
  function fillNotes() {
    D.levels.forEach(L => {
      const t = $("#note-" + L.id), v = state.notes[L.id] || "";
      if (t && !pendingNotes.has(L.id) && t.value !== v) t.value = v;
    });
  }

  /* ---------------- leaf registry ---------------- */
  const LEAF = new Map();               // id -> {def, text, meta}
  const reg = (it) => { LEAF.set(it.id, { def: !!it.done, text: it.text, meta: it.meta || "" }); return it.id; };
  const isOn = id => (id in state.checked ? !!state.checked[id] : LEAF.get(id).def);

  const levelLeaves = L => [...L.modules.flatMap(m => m.topics.map(t => t.id)), ...L.capstones.flatMap(c => c.items.map(i => i.id))];
  const moduleLeaves = m => m.topics.map(t => t.id);
  const groupLeaves = g => g.items.map(i => i.id);
  const trackLeaves = t => t.groups.flatMap(groupLeaves);
  const projLeaves = p => p.dod.map(d => d.id);
  const ratio = ids => { const n = ids.length; if (!n) return 0; return ids.filter(isOn).length / n; };

  D.levels.forEach(L => { L.modules.forEach(m => m.topics.forEach(reg)); L.capstones.forEach(c => c.items.forEach(reg)); });
  D.tracks.forEach(t => t.groups.forEach(g => g.items.forEach(reg)));
  D.fdeProjects.forEach(p => p.dod.forEach(reg));
  const ALL = [...LEAF.keys()];

  // Optional levels and modules can be ticked, but never count towards level, phase or overall progress.
  const OPT = new Set(D.levels.flatMap(L => L.optional ? levelLeaves(L) : L.modules.filter(m => m.optional).flatMap(moduleLeaves)));
  const core = ids => ids.filter(id => !OPT.has(id));
  const levelGoal = L => L.optional ? levelLeaves(L) : core(levelLeaves(L));   // an optional level still tracks itself
  const CORE = core(ALL), CORE_LEVELS = D.levels.filter(L => !L.optional).length;

  /* ---------------- refs for live updates ---------------- */
  const UI = { cbs: new Map(), lis: new Map(), bars: [], modCbs: [], levelPills: [], phaseChips: [], projCards: [] };

  function checklist(items) {
    const ul = el("ul", { class: "ck" });
    items.forEach(it => {
      const id = it.id, cid = "cb-" + id.replace(/[^a-z0-9]/gi, "-");
      const cb = el("input", { type: "checkbox", class: "cb", id: cid, "data-id": id });
      const lab = el("label", { for: cid });
      const span = el("span", { class: "t" }, it.text);
      lab.append(span); if (it.meta) lab.append(el("small", {}, it.meta));
      const li = el("li", { "data-id": id, "data-text": (it.text + " " + (it.meta || "")).toLowerCase() }, cb, lab);
      UI.cbs.set(id, cb); UI.lis.set(id, li);
      ul.append(li);
    });
    return ul;
  }
  function bar(ids, color) {
    const b = el("div", { class: "bar", style: color ? `--c:${color}` : null }, el("i"));
    const pct = el("span", { class: "pct" }, "0%");
    UI.bars.push({ ids, fill: b.firstChild, pct });
    return { b, pct };
  }

  /* ---------------- render: hero + timeline ---------------- */
  function renderHero() {
    $("#heroLead").textContent = `${D.profile.headline}. ${D.profile.role}. ${D.profile.goal}`;
    $("#heroPos").textContent = `“${D.profile.positioning}”`;
    const days = Math.max(0, Math.ceil((TARGET - new Date()) / 864e5));
    $("#stDays").textContent = days.toLocaleString();
  }
  function renderTimeline() {
    const tl = $("#timeline");
    const start = new Date("2026-12-24"), end = TARGET, span = end - start;
    const pos = d => Math.max(0, Math.min(100, ((d - start) / span) * 100));
    const now = new Date();
    tl.append(el("div", { class: "tl__fill", style: `width:${pos(now)}%` }));
    // near either end, the label sits beside its marker instead of running off the page
    const edge = pos(now) < 15 ? " tl__now--start" : pos(now) > 85 ? " tl__now--end" : "";
    tl.append(el("div", { class: "tl__now" + edge, style: `left:${pos(now)}%` }, "TODAY · " + now.toLocaleDateString(undefined, { day: "2-digit", month: "short", year: "numeric" })));
    const ms = D.milestones.filter(m => m.date !== "2028-03-01");
    ms.forEach((m, i) => {
      const d = new Date(m.date);
      const cls = "tl__m" + (d <= now ? " past" : "") + (i === ms.length - 1 ? " goal" : "");
      tl.append(el("div", { class: cls, style: `left:${pos(d)}%` }, el("i"), el("span", {}, m.label), el("small", {}, d.toLocaleDateString(undefined, { month: "short", year: "numeric" }))));
    });
  }

  /* ---------------- render: tracks ---------------- */
  const TRACK_COLOR = { cert: "var(--ph-retrieval)", platform: "var(--ph-production)", customer: "var(--coral)" };
  function renderTrack(t, open) {
    const color = TRACK_COLOR[t.id] || "var(--amber)";
    const ids = trackLeaves(t);
    const { b, pct } = bar(ids, color);
    const card = el("details", { class: "card track", id: "card-" + t.id, open: open || null, style: `--c:${color}` },
      el("summary", {},
        el("div", { class: "card__idx", "aria-hidden": "true" }, t.icon),
        el("div", {}, el("div", { class: "card__title" }, t.title), el("div", { class: "card__sub" }, t.kicker)),
        el("div", { class: "card__meta" }, pct, b)),
      el("div", { class: "card__body" }, el("div", { class: "groups" }, t.groups.map(g => {
        const gb = bar(groupLeaves(g));
        return el("div", { class: "group" },
          el("div", { class: "group__h" }, el("h4", {}, g.title), gb.pct), checklist(g.items), gb.b);
      }))));
    return card;
  }

  /* ---------------- render: phases ---------------- */
  function renderPhases() {
    const host = $("#phases");
    D.phases.forEach((p, i) => {
      const ids = core(p.levels.flatMap(n => levelLeaves(D.levels[n])));
      const { b, pct } = bar(ids, phColor(p.id));
      const chips = p.levels.map(n => { const opt = D.levels[n].optional, a = el("a", { class: "chip-l" + (opt ? " opt" : ""), href: "#lvl-" + n, title: opt ? "Optional level" : null }, "L" + n); UI.phaseChips.push({ n, a }); return a; });
      host.append(el("div", { class: "phase reveal", style: `--c:${phColor(p.id)};animation-delay:${i * 0.05}s` },
        el("div", { class: "phase__n" }, "PHASE " + String(i + 1).padStart(2, "0")),
        el("div", { class: "phase__t" }, p.name), el("div", { class: "phase__tag" }, p.tag),
        el("div", { class: "phase__lv" }, chips), b, el("div", { style: "margin-top:6px" }, pct)));
    });
  }

  /* ---------------- render: levels ---------------- */
  function renderLevels() {
    const host = $("#levelList");
    D.levels.forEach(L => {
      const c = phColor(L.phase), ids = levelGoal(L);
      const { b, pct } = bar(ids, c);
      const pill = el("span", { class: "pill" }, "not started"); UI.levelPills.push({ L, pill });
      const mods = el("div", { class: "mods" }, L.modules.map(m => {
        const mcb = el("input", { type: "checkbox", class: "cb", "aria-label": "Tick every topic in " + m.title, onclick: e => e.stopPropagation(),
          onchange: e => { const on = e.target.checked; commit(s => moduleLeaves(m).forEach(id => { s.checked[id] = on; })); refresh(); } });
        UI.modCbs.push({ m, cb: mcb });
        const count = el("span", { class: "mod__c" + (m.optional ? " opt" : "") }, "");
        UI.bars.push({ ids: moduleLeaves(m), fill: null, pct: count, fmt: "count" });
        return el("details", { class: "mod", "data-mod": m.id },
          el("summary", {}, mcb, el("span", { class: "mod__t" }, m.title), count, el("span", { class: "chev", "aria-hidden": "true" }, "›")),
          el("div", { class: "mod__body" }, m.outcome ? el("div", { class: "mod__out" }, el("b", {}, "Outcome"), m.outcome) : null, checklist(m.topics)));
      }));
      const caps = L.capstones.map(cp => el("div", { class: "cap" },
        el("div", { class: "eyebrow" }, "Build · level project"), el("h4", {}, cp.title),
        cp.result ? el("p", {}, "Result: " + cp.result) : null, checklist(cp.items)));
      const projLinks = L.projects.length ? el("div", { class: "proj-links" }, L.projects.map(n => el("a", { href: "#proj-" + n }, "Project " + n))) : L.optional ? null : el("p", {}, "Concept level: feeds every project.");
      const notes = el("textarea", { id: "note-" + L.id, placeholder: "What I built, links, blockers, dates…" });
      notes.value = (state && state.notes && state.notes[L.id]) || "";
      notes.addEventListener("input", () => queueNote(L.id, notes));
      const card = el("details", { class: "card level", id: "lvl-" + L.n, style: `--c:${c}` },
        el("summary", {},
          el("div", { class: "card__idx" }, String(L.n).padStart(2, "0")),
          el("div", {}, el("span", { class: "tag" }, PH[L.phase].name), el("span", { class: "tag", style: "color:var(--paper-3)" }, L.modules.length + " modules"), L.optional ? el("span", { class: "tag tag--opt" }, "optional") : null,
            el("div", { class: "card__title" }, L.title), el("div", { class: "card__sub" }, L.summary)),
          el("div", { class: "card__meta" }, el("div", { style: "display:flex;gap:8px;align-items:center" }, pill, pct), b)),
        el("div", { class: "card__body" },
          el("div", { class: "meta-grid" },
            el("div", { class: "note-box twist" }, el("h4", {}, "My twist"), el("p", {}, L.twist)),
            el("div", { class: "note-box" }, el("h4", {}, "On my FDE timeline"), el("p", {}, L.fde), projLinks)),
          el("div", { class: "note-box", style: "margin-bottom:16px" }, el("h4", {}, "Free resources"), el("div", { class: "res" }, L.resources.map(r => el("a", { href: r.u, target: "_blank", rel: "noopener" }, r.t)))),
          mods, caps,
          el("div", { class: "notes" }, el("label", { for: "note-" + L.id }, "My notes for level " + L.n), notes)));
      host.append(card);
    });
  }

  /* ---------------- render: projects ---------------- */
  function renderProjects() {
    const host = $("#projectGrid");
    D.fdeProjects.forEach(p => {
      const { b, pct } = bar(projLeaves(p), "var(--teal)");
      const card = el("article", { class: "proj", id: "proj-" + p.n },
        el("div", { class: "proj__n" }, String(p.n)), el("h3", {}, p.title),
        el("div", { class: "proj__m" }, p.phase + (p.effort ? " · " + p.effort : "")),
        el("div", { class: "proj__s" }, p.skills),
        p.levels.length ? el("div", { class: "proj-links", style: "--c:var(--paper-3)" }, p.levels.map(n => el("a", { href: "#lvl-" + n }, "L" + n))) : null,
        el("div", { class: "eyebrow", style: "margin-top:4px" }, "Definition of done"), checklist(p.dod),
        el("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-top:auto" }, pct), b);
      UI.projCards.push({ p, card });
      host.append(card);
    });
  }

  /* ---------------- refresh (progress + checkbox state) ---------------- */
  let artTimer = null, lastArtP = -1;
  function refresh() {
    UI.cbs.forEach((cb, id) => { const on = isOn(id); cb.checked = on; UI.lis.get(id).classList.toggle("is-done", on); });
    UI.bars.forEach(o => {
      const n = o.ids.length, k = o.ids.filter(isOn).length, r = n ? k / n : 0;
      if (o.fill) o.fill.style.width = (r * 100).toFixed(1) + "%";
      o.pct.textContent = o.fmt === "count" ? `${k}/${n}` : Math.round(r * 100) + "%";
    });
    UI.modCbs.forEach(({ m, cb }) => { const r = ratio(moduleLeaves(m)); cb.checked = r === 1; cb.indeterminate = r > 0 && r < 1; });
    let levelsDone = 0;
    UI.levelPills.forEach(({ L, pill }) => {
      const r = ratio(levelGoal(L));
      pill.className = "pill" + (r === 1 ? " done" : r > 0 ? " prog" : "");
      pill.textContent = r === 1 ? "done" : r > 0 ? "in progress" : "not started";
      if (r === 1 && !L.optional) levelsDone++;
    });
    UI.phaseChips.forEach(({ n, a }) => a.classList.toggle("done", ratio(levelGoal(D.levels[n])) === 1));
    UI.projCards.forEach(({ p, card }) => card.classList.toggle("complete", ratio(projLeaves(p)) === 1));
    const done = CORE.filter(isOn).length, p = done / CORE.length, extra = [...OPT].filter(isOn).length;
    $("#stPct").textContent = Math.round(p * 100) + "%";
    $("#stItems").textContent = done.toLocaleString();
    $("#stItems").title = `${done} of ${CORE.length} core items, plus ${extra} of ${OPT.size} optional`;
    $("#stLevels").textContent = `${levelsDone}/${CORE_LEVELS}`;
    $("#ring").style.setProperty("--p", (p * 100).toFixed(1));
    $("#ringTxt").textContent = Math.round(p * 100) + "%";
    $("#artCaption").textContent = `${done} of ${CORE.length} ticks drawn` + (extra ? ` · +${extra} optional` : "");
    $("#artSeed").textContent = `SEED 2028 · FIELD ${(p * 100).toFixed(1)}%`;
    if (Math.abs(p - lastArtP) > 0.0004) { clearTimeout(artTimer); artTimer = setTimeout(() => { lastArtP = p; window.RoadmapArt.draw($("#art"), p); }, lastArtP < 0 ? 0 : 220); }
    applyFilter();
  }

  /* ---------------- search + filter ---------------- */
  let filter = "all", query = "";
  const HEADS = [];                     // searchable headings: { node, text, box }
  function indexHeadings() {
    document.querySelectorAll(".mod__t, .cap h4, .group__h h4, .proj h3, .card__title").forEach(node =>
      HEADS.push({ node, text: node.textContent, box: node.closest(".mod, .cap, .group, .proj, details.card") }));
  }
  function mark(node, text, q) {
    const i = q ? text.toLowerCase().indexOf(q) : -1;
    if (i >= 0) node.innerHTML = esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
    else if (node.firstElementChild) node.textContent = text;
  }
  // Ids to show for a query. A module, build, group or project title brings in all its items.
  // A level or track title does so only when nothing inside it matches more closely.
  function searchIds(q) {
    const hits = new Set(), titled = new Set();
    const idsIn = box => [...box.querySelectorAll(".ck li")].map(li => li.dataset.id);
    UI.lis.forEach((li, id) => { if (li.dataset.text.includes(q)) hits.add(id); });
    const heads = HEADS.filter(h => h.text.toLowerCase().includes(q));
    heads.filter(h => !h.box.matches("details.card")).forEach(h => idsIn(h.box).forEach(id => hits.add(id)));
    heads.filter(h => h.box.matches("details.card")).forEach(h => {
      const ids = idsIn(h.box); if (!ids.some(id => hits.has(id))) ids.forEach(id => titled.add(id));
    });
    return { hits, titled };
  }
  function applyFilter() {
    const q = query.trim().toLowerCase();
    const { hits, titled } = q ? searchIds(q) : { hits: null, titled: null };
    let shown = 0;
    UI.lis.forEach((li, id) => {
      const on = isOn(id);
      const matchQ = !q || hits.has(id) || titled.has(id);
      const matchF = filter === "all" || (filter === "done" ? on : !on);
      const vis = matchQ && matchF;
      li.classList.toggle("hidden", !vis);
      if (vis) shown++;
      mark(li.querySelector(".t"), LEAF.get(id).text, q);
    });
    HEADS.forEach(h => mark(h.node, h.text, q));
    const active = !!q || filter !== "all";
    document.querySelectorAll(".mod, .group, details.card, .proj").forEach(box => {
      const vis = [...box.querySelectorAll(".ck li:not(.hidden)")], any = vis.length > 0;
      box.classList.toggle("hidden", active && !any);
      // open what matched; when only the level title matched, leave its modules closed
      if (q && box.tagName === "DETAILS" && any && (box.matches(".card") || vis.some(li => hits.has(li.dataset.id)))) box.open = true;
    });
    $("#count").textContent = active ? `${shown} matching items` : `${ALL.length.toLocaleString()} items`;
  }

  /* ---------------- events ---------------- */
  document.addEventListener("change", e => {
    const cb = e.target.closest("input.cb[data-id]"); if (!cb) return;
    const id = cb.dataset.id, on = cb.checked;
    commit(s => { s.checked[id] = on; }); refresh();
  });
  $("#q").addEventListener("input", e => { query = e.target.value; applyFilter(); });
  document.addEventListener("keydown", e => { if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") { e.preventDefault(); $("#q").focus(); } });
  function setFilter(f) { filter = f; document.querySelectorAll(".seg button").forEach(x => x.setAttribute("aria-pressed", x.dataset.f === f)); applyFilter(); }
  document.querySelectorAll(".seg button").forEach(b => b.addEventListener("click", () => setFilter(b.dataset.f)));

  // keep this tab current when another tab saves, and never leave with unsaved notes
  function syncFromStorage() { state = load() || blank(); fillNotes(); stampSaved(); refresh(); }
  window.addEventListener("storage", e => { if (e.key === KEY || e.key === null) syncFromStorage(); });
  window.addEventListener("pageshow", e => { if (e.persisted) syncFromStorage(); });
  window.addEventListener("pagehide", flushNotes);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flushNotes(); });

  // links to a level or project: clear a search that hides it, and open the card
  function revealTarget(hash) {
    if (!/^#(lvl|proj)-\d+$/.test(hash)) return null;
    const target = $(hash); if (!target) return null;
    if (target.classList.contains("hidden")) { query = ""; $("#q").value = ""; setFilter("all"); }
    if (target.tagName === "DETAILS") target.open = true;
    return target;
  }
  document.addEventListener("click", e => { const a = e.target.closest('a[href^="#"]'); if (a) revealTarget(a.getAttribute("href")); });
  window.addEventListener("hashchange", () => revealTarget(location.hash));

  // section menu on small screens
  const nav = $("#nav"), btnMenu = $("#btnMenu");
  function setMenu(open) { nav.classList.toggle("open", open); btnMenu.setAttribute("aria-expanded", open); }
  btnMenu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  document.addEventListener("click", e => { if (!btnMenu.contains(e.target) && (!nav.contains(e.target) || e.target.closest("a"))) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); btnMenu.focus(); } });
  let expanded = false;
  $("#btnExpand").addEventListener("click", () => {
    expanded = !expanded;
    document.querySelectorAll("details.card, details.mod").forEach(d => d.open = expanded);
    $("#btnExpand").textContent = expanded ? "Collapse all" : "Expand all";
  });

  function doExport() {
    flushNotes();
    const payload = { app: "fde-logbook", version: 1, exportedAt: new Date().toISOString(), checked: state.checked, notes: state.notes,
      summary: { done: CORE.filter(isOn).length, total: CORE.length, optionalDone: [...OPT].filter(isOn).length, optionalTotal: OPT.size } };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const a = el("a", { href: URL.createObjectURL(blob), download: `progress-${new Date().toISOString().slice(0, 10)}.json` });
    document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast("Progress exported. Commit it as progress.json to publish");
  }
  function importData(obj, src) {
    if (!obj || typeof obj.checked !== "object") throw new Error("Not a logbook progress file");
    const known = Object.keys(obj.checked).filter(k => LEAF.has(k)).length;
    dropPendingNotes();
    state = Object.assign(blank(), { checked: obj.checked, notes: obj.notes || {} });
    save(); fillNotes(); refresh();
    toast(`Loaded ${known} ticks from ${src}`);
  }
  $("#btnExport").addEventListener("click", doExport);
  $("#btnExport2").addEventListener("click", doExport);
  $("#btnImport").addEventListener("click", () => $("#fileImport").click());
  $("#fileImport").addEventListener("change", async e => {
    const f = e.target.files[0]; if (!f) return;
    try { importData(JSON.parse(await f.text()), f.name); } catch (err) { toast("Import failed: " + err.message); }
    e.target.value = "";
  });
  $("#btnReset").addEventListener("click", () => {
    if (!confirm("Reset all ticks and notes in this browser? Export first if you want a backup.")) return;
    dropPendingNotes(); state = blank(); save(); fillNotes(); refresh(); toast("Reset to the starting state");
  });

  let toastT; function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2600); }
  window.__logbook = { state: () => state, total: ALL.length, isOn };

  /* ---------------- boot ---------------- */
  async function boot() {
    renderHero(); renderTimeline();
    $("#track-role").append(renderTrack(D.tracks[0], true));
    renderPhases(); renderLevels(); renderProjects();
    $("#track-cert").append(renderTrack(D.tracks[1], true));
    $("#track-platform").append(renderTrack(D.tracks[2], false));
    $("#track-customer").append(renderTrack(D.tracks[3], true));
    indexHeadings();
    if (!state) {
      state = blank();
      // first visit: if the repo has a committed progress.json, start from it (public progress)
      try {
        if (location.protocol.startsWith("http")) {
          const r = await fetch("progress.json", { cache: "no-store" });
          if (r.ok) { const j = await r.json(); if (j && j.checked && !load()) { state.checked = j.checked; state.notes = j.notes || {}; } }
        }
      } catch (e) { /* no published progress: fine */ }
      fillNotes();
    }
    stampSaved(); refresh();
    const target = revealTarget(location.hash); if (target) target.scrollIntoView({ behavior: "instant" });
  }
  boot();
})();
