import { normalizePath, type App, type TFile } from "obsidian";

interface SnapshotIndexEntry { path: string; file: string; timestamp: number; bytes: number }

export class RecoveryStore {
  private readonly root: string;
  private readonly indexPath: string;

  constructor(private readonly app: App) {
    this.root = normalizePath(`${app.vault.configDir}/plugins/knowledge-notebook-tools/recovery`);
    this.indexPath = normalizePath(`${this.root}/index.json`);
  }

  private async ensure(): Promise<void> {
    if (!(await this.app.vault.adapter.exists(this.root))) await this.app.vault.adapter.mkdir(this.root);
  }

  private async loadIndex(): Promise<SnapshotIndexEntry[]> {
    try {
      return JSON.parse(await this.app.vault.adapter.read(this.indexPath)) as SnapshotIndexEntry[];
    } catch {
      return [];
    }
  }

  async save(file: TFile, content: string): Promise<void> {
    await this.ensure();
    const timestamp = Date.now();
    const safe = file.path.replace(/[^A-Za-z0-9._-]/gu, "_").slice(-120);
    const snapshot = normalizePath(`${this.root}/${timestamp}-${safe}.md`);
    await this.app.vault.adapter.write(snapshot, content);
    const index = await this.loadIndex();
    index.push({ path: file.path, file: snapshot, timestamp, bytes: new TextEncoder().encode(content).length });
    await this.prune(index);
  }

  private async prune(index: SnapshotIndexEntry[]): Promise<void> {
    const byPath = new Map<string, SnapshotIndexEntry[]>();
    for (const entry of index.sort((a, b) => b.timestamp - a.timestamp)) {
      const entries = byPath.get(entry.path) ?? [];
      entries.push(entry);
      byPath.set(entry.path, entries);
    }
    const keep = [...byPath.values()].flatMap((entries) => entries.slice(0, 20)).sort((a, b) => b.timestamp - a.timestamp);
    let total = 0;
    const allowed: SnapshotIndexEntry[] = [];
    for (const entry of keep) {
      if (total + entry.bytes <= 50 * 1024 * 1024) {
        allowed.push(entry);
        total += entry.bytes;
      }
    }
    const allowedFiles = new Set(allowed.map((entry) => entry.file));
    for (const entry of index) {
      if (!allowedFiles.has(entry.file) && (await this.app.vault.adapter.exists(entry.file))) {
        await this.app.vault.adapter.remove(entry.file);
      }
    }
    await this.app.vault.adapter.write(this.indexPath, JSON.stringify(allowed, null, 2));
  }

  async latest(file: TFile): Promise<string | null> {
    const match = (await this.loadIndex()).filter((entry) => entry.path === file.path).sort((a, b) => b.timestamp - a.timestamp)[0];
    return match ? this.app.vault.adapter.read(match.file) : null;
  }
}
