import type { App, TFile } from "obsidian";

export interface PreflightIssue { path: string; kind: "conflict" | "credential" | "format"; message: string }

const credentialPatterns = [
  /-----BEGIN (?:OPENSSH|RSA|EC|DSA) PRIVATE KEY-----/u,
  /\b(?:api[_-]?key|token|password|secret)\s*[:=]\s*["']?[A-Za-z0-9_\-]{16,}/iu,
];

export async function runPreflight(app: App, files?: TFile[]): Promise<PreflightIssue[]> {
  const issues: PreflightIssue[] = [];
  const targets = files ?? app.vault.getMarkdownFiles();
  for (const file of targets) {
    const text = await app.vault.cachedRead(file);
    if (/^(?:<<<<<<<|=======|>>>>>>>)(?: .*)?$/mu.test(text)) {
      issues.push({ path: file.path, kind: "conflict", message: "存在未解决的 Git 冲突标记" });
    }
    if (credentialPatterns.some((pattern) => pattern.test(text))) {
      issues.push({ path: file.path, kind: "credential", message: "疑似包含明文凭据，请在提交前人工核验" });
    }
    if (/\u0000/u.test(text)) issues.push({ path: file.path, kind: "format", message: "包含 NUL 字符" });
  }
  return issues;
}
