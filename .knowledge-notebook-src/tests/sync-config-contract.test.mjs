import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { resolve } from "node:path";

const vault = resolve(import.meta.dirname, "..", "..");

test("Knowledge Sync ships one cross-platform configuration-sync contract", async () => {
  const desktopRuntime = await readFile(resolve(vault, ".obsidian", "plugins", "knowledge-sync", "main.js"), "utf8");
  const mobileRuntime = await readFile(resolve(vault, ".obsidian-mobile", "plugins", "knowledge-sync", "main.js"), "utf8");
  const desktopManifest = JSON.parse(await readFile(resolve(vault, ".obsidian", "plugins", "knowledge-sync", "manifest.json"), "utf8"));
  const mobileManifest = JSON.parse(await readFile(resolve(vault, ".obsidian-mobile", "plugins", "knowledge-sync", "manifest.json"), "utf8"));

  assert.equal(desktopManifest.version, "0.3.1");
  assert.deepEqual(mobileManifest, desktopManifest);
  assert.equal(mobileRuntime, desktopRuntime);

  for (const required of [
    ".obsidian/plugins/knowledge-sync",
    ".obsidian-mobile/plugins/knowledge-sync",
    "/workspace.json",
    "/workspace-mobile.json",
    ".knowledge-sync-recovery",
    ".knowledge-sync-index",
    "configurationChanged",
    "Obsidian",
  ]) {
    assert.ok(desktopRuntime.includes(required), `Knowledge Sync runtime is missing policy marker: ${required}`);
  }
});

test("the offline manual explains exact shared and device-local configuration boundaries", async () => {
  const manual = await readFile(resolve(vault, ".knowledge-notebook-src", "manual", "content", "manual.html"), "utf8");
  for (const required of [
    "Obsidian 配置会不会同步",
    ".obsidian/hotkeys.json",
    ".obsidian-mobile/",
    "workspace-mobile.json",
    "config: update shared hotkeys",
    "重启 Obsidian",
  ]) {
    assert.ok(manual.includes(required), `manual is missing configuration-sync guidance: ${required}`);
  }
});
