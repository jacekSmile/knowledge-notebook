import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const pluginCss = await readFile(resolve(import.meta.dirname, "..", "plugin", "styles.css"), "utf8");
const themeCss = await readFile(resolve(import.meta.dirname, "..", "..", ".obsidian", "snippets", "tokyonight-moon-nvim.css"), "utf8");
const baseCss = `
  *{box-sizing:border-box}body{margin:0;padding:20px;background:#222436;color:#c8d3f5;font:16px system-ui}
  .modal{width:823px;height:640px;max-width:calc(100vw - 20px);padding:20px;background:#1e2030;border:1px solid #3b4261;border-radius:10px}
  .modal-content{height:100%}input,select,textarea,button{font:inherit;color:inherit;background:#222436;border:1px solid #3b4261;border-radius:6px}
  select,input{height:30px}.mod-cta{background:#82aaff;color:#1e2030}
`;

function fixture(): string {
  const options = ["Inbox", "Concept", "Language", "Tool", "Snippet", "Paper", "English", "Word", "Project", "Book", "Documentation", "Repository", "Article", "Video", "Blog"];
  return `<!doctype html><meta charset="utf-8"><style>${baseCss}${pluginCss}</style>
    <div class="modal kn-note-creator-modal"><div class="modal-content"><div class="kn-note-creator">
      <h2>中文标题创建笔记</h2><div class="kn-note-creator__form">
        <label for="type">笔记类型</label><select id="type">${options.map((item) => `<option>${item}</option>`).join("")}</select>
        <label for="zh">中文标题</label><input id="zh" value="Python 对象模型">
        <label for="en">英文文件名</label><input id="en" value="python-object-model">
        <p class="kn-note-creator__destination">01 Programming/Concepts/python-object-model.md</p>
        <p class="kn-note-creator__status"></p>
        <div class="kn-quiz__actions"><button>生成英文文件名</button><button class="mod-cta">创建</button><button>取消</button></div>
      </div></div></div></div>`;
}

test("note type and every creator control remain fully visible", async ({ page }) => {
  await page.setContent(fixture());
  await expect(page.locator("#type option")).toHaveCount(15);
  for (const selector of ["#type", "#zh", "#en"]) {
    const box = await page.locator(selector).boundingBox();
    expect(box, selector).not.toBeNull();
    expect(box!.height, selector).toBeGreaterThanOrEqual(43);
  }
  const selectStyle = await page.locator("#type").evaluate((element) => {
    const style = getComputedStyle(element);
    return { height: style.height, lineHeight: style.lineHeight, paddingTop: style.paddingTop, paddingBottom: style.paddingBottom };
  });
  expect(selectStyle.height).toBe("44px");
  expect(selectStyle.lineHeight).toBe("normal");
  expect(selectStyle.paddingTop).toBe("0px");
  expect(selectStyle.paddingBottom).toBe("0px");
  const selectFits = await page.locator("#type").evaluate((element) => element.scrollHeight <= element.clientHeight + 1);
  expect(selectFits).toBe(true);
});

test("creator layout has no horizontal clipping or controls outside the modal", async ({ page }) => {
  await page.setContent(fixture());
  const result = await page.locator(".kn-note-creator-modal").evaluate((modal) => {
    const modalRect = modal.getBoundingClientRect();
    const controls = [...modal.querySelectorAll("input,select,button,p")].filter((element) => getComputedStyle(element).display !== "none").map((element) => {
      const rect = element.getBoundingClientRect();
      return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
    });
    return {
      horizontalOverflow: modal.scrollWidth - modal.clientWidth,
      verticalOverflow: modal.scrollHeight - modal.clientHeight,
      inside: controls.every((rect) => rect.left >= modalRect.left - 1 && rect.right <= modalRect.right + 1 && rect.top >= modalRect.top - 1 && rect.bottom <= modalRect.bottom + 1),
    };
  });
  expect(result.horizontalOverflow).toBeLessThanOrEqual(1);
  expect(result.verticalOverflow).toBeLessThanOrEqual(1);
  expect(result.inside).toBe(true);
  const modalHeight = (await page.locator(".kn-note-creator-modal").boundingBox())?.height ?? 999;
  expect(modalHeight).toBeLessThan(560);
});

test("alias pills keep text and remove icon vertically aligned", async ({ page }) => {
  await page.setContent(`<!doctype html><meta charset="utf-8"><style>${baseCss}${themeCss}</style>
    <div class="metadata-property" data-property-type="multitext" data-property-key="aliases">
      <span class="multi-select-pill"><span class="multi-select-pill-content">复习中心</span><span class="multi-select-pill-remove-button"><svg viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor"/></svg></span></span>
    </div>`);
  const result = await page.locator(".multi-select-pill").evaluate((pill) => {
    const text = pill.querySelector(".multi-select-pill-content")!.getBoundingClientRect();
    const remove = pill.querySelector(".multi-select-pill-remove-button")!.getBoundingClientRect();
    const rect = pill.getBoundingClientRect();
    return {
      display: getComputedStyle(pill).display,
      alignItems: getComputedStyle(pill).alignItems,
      centerDelta: Math.abs((text.top + text.bottom) / 2 - (remove.top + remove.bottom) / 2),
      clipped: text.top < rect.top - 1 || text.bottom > rect.bottom + 1 || remove.top < rect.top - 1 || remove.bottom > rect.bottom + 1,
    };
  });
  expect(result.display).toBe("inline-flex");
  expect(result.alignItems).toBe("center");
  expect(result.centerDelta).toBeLessThanOrEqual(1);
  expect(result.clipped).toBe(false);
});

test("dictionary layout stays readable without horizontal overflow", async ({ page }) => {
  await page.setContent(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${baseCss}${pluginCss}</style>
    <div class="modal kn-language-modal"><div class="modal-content kn-language"><h2>英文查词</h2>
      <div class="kn-language__search"><input type="search" value="hello"><button class="mod-cta">查词</button></div>
      <div class="kn-language__result"><div class="kn-language__heading"><h2>hello</h2><span class="kn-language__source">有道词典</span></div>
      <div class="kn-language__phonetics"><span>英 /həˈləʊ/</span><span>美 /həˈloʊ/</span></div>
      <div class="kn-quiz__actions kn-language__actions"><button>英音</button><button>美音</button><button class="mod-cta">保存</button><a class="kn-language__link">有道</a></div>
      <section class="kn-language__section"><h3>释义</h3><div class="kn-language__table-wrap"><table class="kn-language__table"><thead><tr><th>词性</th><th>中文释义</th></tr></thead><tbody><tr><td data-label="词性" class="kn-language__pos-cell">int.</td><td data-label="中文释义">喂，你好</td></tr></tbody></table></div></section>
      <section class="kn-language__section"><h3>英英释义</h3><ol class="kn-language__definitions"><li class="kn-language__definition"><div class="kn-language__definition-meta"><span class="kn-language__pos">CONVENTION</span><span class="kn-language__definition-source">Collins</span></div><p class="kn-language__definition-en">You say “hello” to someone when you meet them.</p><p class="kn-language__definition-zh">你好（打招呼用语）</p></li></ol></section>
      <section class="kn-language__section"><h3>例句</h3><div class="kn-language__table-wrap"><table class="kn-language__table"><thead><tr><th>英文例句</th><th>中文翻译</th><th>发音</th></tr></thead><tbody><tr><td data-label="英文例句" class="kn-language__example-en">Hello, this is John Thompson.</td><td data-label="中文翻译" class="kn-language__example-zh">你好，我是约翰·汤普森。<span class="kn-language__machine-badge">自动翻译</span></td><td data-label="发音" class="kn-language__audio-cell"><button class="kn-language__small-button">播放</button></td></tr></tbody></table></div></section>
      <section class="kn-language__section"><h3>搭配</h3><div class="kn-language__table-wrap"><table class="kn-language__table"><thead><tr><th>英文搭配</th><th>中文释义</th></tr></thead><tbody><tr><td data-label="英文搭配" class="kn-language__phrase">say hello</td><td data-label="中文释义">打招呼；问好</td></tr></tbody></table></div></section>
      </div></div></div>`);
  const overflow = await page.locator(".kn-language-modal").evaluate((modal) => modal.scrollWidth - modal.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  for (const selector of [".kn-language__search input", ".kn-language__search button", ".kn-language__small-button"]) {
    await expect(page.locator(selector)).toBeVisible();
  }
  await expect(page.locator(".kn-language__definition-en")).toHaveText("You say “hello” to someone when you meet them.");
  await expect(page.locator(".kn-language__definition-zh")).toHaveText("你好（打招呼用语）");
  await expect(page.locator(".kn-language__table")).toHaveCount(3);
  const tableDisplay = await page.locator(".kn-language__table").first().evaluate((table) => getComputedStyle(table).display);
  expect(tableDisplay).toBe((page.viewportSize()?.width ?? 1000) <= 600 ? "block" : "table");
});
