interface ManualState {
  version: 2;
  theme: "system" | "light" | "dark";
  fontScale: number;
  readingWidth: "narrow" | "normal" | "wide";
  lastSection: string;
  positions: Record<string, number>;
  completed: Record<string, boolean>;
  bookmarks: string[];
  collapsed: string[];
  tests: Record<string, boolean>;
}

const STORAGE_KEY = "knowledge-notebook-manual:v3";
const defaultState: ManualState = { version: 2, theme: "system", fontScale: 1, readingWidth: "normal", lastSection: "welcome", positions: {}, completed: {}, bookmarks: [], collapsed: [], tests: {} };

function safeRecord(value: unknown): Record<string, boolean> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const output: Record<string, boolean> = Object.create(null) as Record<string, boolean>;
  for (const [key, item] of Object.entries(value)) if (!/[\[\]{}]/u.test(key) && typeof item === "boolean") output[key.slice(0, 200)] = item;
  return output;
}

function validateState(value: unknown): ManualState {
  if (!value || typeof value !== "object" || Array.isArray(value)) return { ...defaultState };
  const input = value as Partial<ManualState>;
  const positions: Record<string, number> = Object.create(null) as Record<string, number>;
  if (input.positions && typeof input.positions === "object" && !Array.isArray(input.positions)) {
    for (const [key, item] of Object.entries(input.positions)) if (typeof item === "number" && Number.isFinite(item)) positions[key.slice(0, 200)] = Math.max(0, item);
  }
  return {
    version: 2,
    theme: ["system", "light", "dark"].includes(String(input.theme)) ? input.theme as ManualState["theme"] : "system",
    fontScale: typeof input.fontScale === "number" ? Math.max(.8, Math.min(1.4, input.fontScale)) : 1,
    readingWidth: ["narrow", "normal", "wide"].includes(String(input.readingWidth)) ? input.readingWidth as ManualState["readingWidth"] : "normal",
    lastSection: typeof input.lastSection === "string" ? input.lastSection.slice(0, 200) : "welcome",
    positions,
    completed: safeRecord(input.completed),
    bookmarks: Array.isArray(input.bookmarks) ? input.bookmarks.filter((item): item is string => typeof item === "string").slice(0, 200) : [],
    collapsed: Array.isArray(input.collapsed) ? input.collapsed.filter((item): item is string => typeof item === "string").slice(0, 200) : [],
    tests: safeRecord(input.tests),
  };
}

function loadState(): ManualState {
  let raw: string | null = null;
  try { raw = localStorage.getItem(STORAGE_KEY); } catch { /* use window.name fallback */ }
  if (!raw && window.name.startsWith(`${STORAGE_KEY}:`)) raw = window.name.slice(STORAGE_KEY.length + 1);
  try { return validateState(JSON.parse(raw ?? "null")); }
  catch { return { ...defaultState }; }
}

let state = loadState();
function save(): void {
  const serialized = JSON.stringify(state);
  try { localStorage.setItem(STORAGE_KEY, serialized); }
  catch { /* window.name below is the reload-safe fallback */ }
  try { window.name = `${STORAGE_KEY}:${serialized}`; } catch { /* readable without storage */ }
}
const $ = <T extends Element>(selector: string): T | null => document.querySelector<T>(selector);
const $$ = <T extends Element>(selector: string): T[] => [...document.querySelectorAll<T>(selector)];

function applyPreferences(): void {
  document.documentElement.dataset.theme = state.theme;
  document.documentElement.dataset.width = state.readingWidth;
  document.documentElement.style.setProperty("--font-scale", String(state.fontScale));
  const theme = $<HTMLSelectElement>("#theme"); if (theme) theme.value = state.theme;
  const width = $<HTMLSelectElement>("#reading-width"); if (width) width.value = state.readingWidth;
  const size = $<HTMLInputElement>("#font-scale"); if (size) size.value = String(state.fontScale);
}

function createToc(): void {
  const nav = $("#toc"); if (!nav) return;
  for (const section of $$<HTMLElement>("main section.chapter[id]")) {
    const heading = section.querySelector("h2"); if (!heading) continue;
    const link = document.createElement("a"); link.href = `#${section.id}`; link.textContent = heading.textContent ?? section.id; link.dataset.target = section.id;
    nav.append(link);
    for (const [index, subheading] of [...section.querySelectorAll<HTMLElement>("h3")].entries()) {
      if (!subheading.id) subheading.id = `${section.id}-sub-${index + 1}`;
      const sublink = document.createElement("a");
      sublink.href = `#${subheading.id}`;
      sublink.textContent = subheading.textContent ?? `小节 ${index + 1}`;
      sublink.className = "toc-sub";
      sublink.dataset.target = subheading.id;
      nav.append(sublink);
    }
    const controls = document.createElement("span"); controls.className = "chapter-tools";
    const bookmark = document.createElement("button"); bookmark.type = "button"; bookmark.className = "icon-button bookmark"; bookmark.setAttribute("aria-label", "收藏本章"); bookmark.textContent = "☆";
    bookmark.addEventListener("click", () => {
      state.bookmarks = state.bookmarks.includes(section.id) ? state.bookmarks.filter((id) => id !== section.id) : [...state.bookmarks, section.id]; save(); refreshChapters();
    });
    const collapse = document.createElement("button"); collapse.type = "button"; collapse.className = "icon-button collapse"; collapse.setAttribute("aria-label", "折叠本章"); collapse.textContent = "−";
    collapse.addEventListener("click", () => {
      state.collapsed = state.collapsed.includes(section.id) ? state.collapsed.filter((id) => id !== section.id) : [...state.collapsed, section.id]; save(); refreshChapters();
    });
    controls.append(bookmark, collapse); heading.append(controls);
  }
}

function refreshChapters(): void {
  for (const section of $$<HTMLElement>("section.chapter[id]")) {
    section.classList.toggle("is-collapsed", state.collapsed.includes(section.id));
    const bookmark = section.querySelector<HTMLButtonElement>(".bookmark");
    const collapse = section.querySelector<HTMLButtonElement>(".collapse");
    if (bookmark) bookmark.textContent = state.bookmarks.includes(section.id) ? "★" : "☆";
    if (collapse) collapse.textContent = state.collapsed.includes(section.id) ? "+" : "−";
  }
  const list = $("#bookmark-list"); if (list) {
    list.replaceChildren(...state.bookmarks.map((id) => {
      const a = document.createElement("a"); a.href = `#${id}`; a.textContent = document.querySelector(`#${CSS.escape(id)} h2`)?.textContent?.replace(/[★☆+−]/gu, "").trim() ?? id; return a;
    }));
  }
}

function setupSearch(): void {
  const input = $<HTMLInputElement>("#search"); const results = $<HTMLElement>("#search-results"); if (!input || !results) return;
  input.addEventListener("input", () => {
    const query = input.value.normalize("NFKC").trim().toLocaleLowerCase();
    results.replaceChildren();
    if (!query) { results.hidden = true; return; }
    const tokens = query.split(/\s+/u).filter(Boolean);
    const entries: { id: string; title: string; body: string }[] = [];
    for (const section of $$<HTMLElement>("section.chapter[id]")) {
      const chapterTitle = section.querySelector("h2")?.textContent ?? section.id;
      const subheadings = [...section.querySelectorAll<HTMLElement>("h3[id]")];
      if (!subheadings.length) entries.push({ id: section.id, title: chapterTitle, body: section.textContent ?? "" });
      for (const subheading of subheadings) {
        const parts = [subheading.textContent ?? ""];
        let sibling = subheading.nextElementSibling;
        while (sibling && sibling.tagName !== "H3") { parts.push(sibling.textContent ?? ""); sibling = sibling.nextElementSibling; }
        entries.push({ id: subheading.id, title: `${chapterTitle} › ${subheading.textContent ?? subheading.id}`, body: parts.join(" ") });
      }
    }
    const matches = entries.filter((entry) => tokens.every((token) => entry.body.normalize("NFKC").toLocaleLowerCase().includes(token))).slice(0, 30);
    for (const entry of matches) {
      const a = document.createElement("a"); a.href = `#${entry.id}`; a.className = "search-hit";
      const title = entry.title;
      const body = entry.body.replace(/\s+/gu, " ");
      const index = Math.max(0, body.toLocaleLowerCase().indexOf(tokens[0] ?? ""));
      a.innerHTML = `<strong></strong><span></span>`; a.querySelector("strong")!.textContent = title; a.querySelector("span")!.textContent = body.slice(Math.max(0, index - 50), index + 150);
      results.append(a);
    }
    if (!matches.length) results.textContent = "没有匹配章节。尝试更短的中文或英文关键词。";
    results.hidden = false;
  });
}

function setupProgress(): void {
  const bar = $<HTMLElement>("#progress-bar"); const label = $("#progress-label");
  const update = (): void => {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const percent = Math.round((scrollY / max) * 100);
    if (bar) bar.style.width = `${percent}%`; if (label) label.textContent = `阅读 ${percent}%`;
  };
  addEventListener("scroll", update, { passive: true }); update();
}

function setupObservers(): void {
  const links = $$<HTMLAnchorElement>("#toc a");
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    const id = visible.target.id;
    const section = visible.target.matches("section.chapter") ? visible.target as HTMLElement : visible.target.closest<HTMLElement>("section.chapter");
    if (section) { state.lastSection = section.id; state.positions[section.id] = scrollY; save(); }
    for (const link of links) { const active = link.dataset.target === id; link.classList.toggle("active", active); if (active) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current"); }
  }, { rootMargin: "-20% 0px -65%", threshold: [0, .2, .6] });
  for (const target of $$<HTMLElement>("section.chapter,h3[id]")) observer.observe(target);
}

function setupChecks(): void {
  for (const input of $$<HTMLInputElement>("input[type=checkbox][data-state-id]")) {
    const summary = input.closest("summary");
    const label = input.closest("label");
    if (summary && label) {
      const title = label.querySelector("span")?.textContent ?? "验收项目";
      summary.textContent = title;
      const completion = document.createElement("label");
      completion.className = "check completion-check";
      label.removeChild(input);
      completion.append(input, document.createTextNode(" 完成此项后勾选"));
      summary.insertAdjacentElement("afterend", completion);
    }
    const id = input.dataset.stateId ?? ""; input.checked = Boolean(state.tests[id]);
    input.addEventListener("change", () => { state.tests[id] = input.checked; save(); });
  }
}

function setupCopy(): void {
  for (const pre of $$<HTMLPreElement>("pre")) {
    pre.tabIndex = 0;
    const button = document.createElement("button"); button.type = "button"; button.className = "copy"; button.textContent = "复制";
    button.addEventListener("click", async () => { await navigator.clipboard.writeText(pre.querySelector("code")?.textContent ?? pre.textContent ?? ""); button.textContent = "已复制"; window.setTimeout(() => { button.textContent = "复制"; }, 1600); });
    pre.append(button);
  }
  for (const region of $$<HTMLElement>(".diagram,.table-scroll")) {
    region.tabIndex = 0;
    region.setAttribute("aria-label", region.classList.contains("diagram") ? "可横向滚动的示意图" : "可横向滚动的表格");
  }
}

function setupControls(): void {
  $("#menu")?.addEventListener("click", () => document.body.classList.toggle("sidebar-open"));
  $("#sidebar-close")?.addEventListener("click", () => document.body.classList.remove("sidebar-open"));
  $("#back-top")?.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  $("#print")?.addEventListener("click", () => print());
  $<HTMLSelectElement>("#theme")?.addEventListener("change", (event) => { state.theme = (event.target as HTMLSelectElement).value as ManualState["theme"]; applyPreferences(); save(); });
  $<HTMLSelectElement>("#reading-width")?.addEventListener("change", (event) => { state.readingWidth = (event.target as HTMLSelectElement).value as ManualState["readingWidth"]; applyPreferences(); save(); });
  $<HTMLInputElement>("#font-scale")?.addEventListener("input", (event) => { state.fontScale = Number((event.target as HTMLInputElement).value); applyPreferences(); save(); });
  $("#export-state")?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "knowledge-notebook-manual-state-v2.json"; document.body.append(a); a.click(); window.setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  });
  const importInput = $<HTMLInputElement>("#import-state");
  importInput?.addEventListener("change", async () => {
    const file = importInput.files?.[0]; if (!file || file.size > 1_000_000) { alert("状态文件不存在或超过 1 MB。 "); return; }
    try {
      let fileText: string;
      try { fileText = await new Response(file).text(); }
      catch {
        fileText = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.addEventListener("load", () => resolve(String(reader.result ?? "")), { once: true });
          reader.addEventListener("error", () => reject(reader.error ?? new Error("读取状态文件失败")), { once: true });
          reader.readAsText(file, "utf-8");
        });
      }
      const parsed = JSON.parse(fileText) as unknown;
      state = validateState(parsed);
      save();
      applyPreferences();
      refreshChapters();
      for (const checkbox of $$<HTMLInputElement>("input[type=checkbox][data-state-id]")) checkbox.checked = Boolean(state.tests[checkbox.dataset.stateId ?? ""]);
      alert("状态已验证并导入。 ");
    }
    catch (error) { alert(`状态文件不是有效 JSON；未修改当前状态。${error instanceof Error ? ` 原因：${error.message}` : ""}`); }
  });
  $("#clear-state")?.addEventListener("click", () => { if (confirm("只清空本浏览器中的手册进度、书签和界面偏好？不会修改 Vault。")) { try { localStorage.removeItem(STORAGE_KEY); } catch {} window.name = ""; location.reload(); } });
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !(event.target instanceof HTMLInputElement) && !(event.target instanceof HTMLTextAreaElement)) { event.preventDefault(); $<HTMLInputElement>("#search")?.focus(); }
    if (event.key === "Escape") { document.body.classList.remove("sidebar-open"); const results = $<HTMLElement>("#search-results"); if (results) results.hidden = true; }
    if (event.altKey && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
      const sections = $$<HTMLElement>("section.chapter"); const index = Math.max(0, sections.findIndex((section) => section.id === state.lastSection)); const next = sections[index + (event.key === "ArrowRight" ? 1 : -1)]; next?.scrollIntoView({ behavior: "smooth" });
    }
  });
  for (const link of $$<HTMLAnchorElement>("#toc a,#search-results a")) link.addEventListener("click", () => document.body.classList.remove("sidebar-open"));
}

applyPreferences(); createToc(); refreshChapters(); setupSearch(); setupProgress(); setupObservers(); setupChecks(); setupCopy(); setupControls();
document.documentElement.classList.add("js");
