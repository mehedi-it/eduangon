// src/lib/db.ts — Cloudflare D1 database helper (OpenNext Workers)
export async function getDB(): Promise<any> {
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare');
    const ctx = await getCloudflareContext({ async: true });
    return (ctx?.env as any)?.DB || (process.env as any)?.DB || null;
  } catch {
    return (process.env as any)?.DB || null;
  }
}

export async function query<T = Record<string, unknown>>(
  sql: string,
  params: unknown[] = []
): Promise<T[]> {
  const db = await getDB();
  if (!db) return [];
  const stmt = db.prepare(sql).bind(...params);
  const result: any = await stmt.all();
  return (result?.results || []) as T[];
}

export async function queryFirst<T = Record<string, unknown>>(
  sql: string,
  params: unknown[] = []
): Promise<T | null> {
  const db = await getDB();
  if (!db) return null;
  const stmt = db.prepare(sql).bind(...params);
  const result: any = await stmt.first();
  return result as T | null;
}

export async function execute(sql: string, params: unknown[] = []) {
  const db = await getDB();
  if (!db) return { success: true, meta: { changes: 1 } };
  const stmt = db.prepare(sql).bind(...params);
  return stmt.run();
}

export function generateId(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}
