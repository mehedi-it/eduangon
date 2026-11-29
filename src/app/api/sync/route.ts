import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db';

interface SyncMutation {
  id: string;
  table: string;
  op: 'upsert' | 'delete';
  recordId: string;
  payload: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as { items?: SyncMutation[] };
    const items = Array.isArray(body.items) ? body.items : [];
    if (items.length === 0) {
      return NextResponse.json({ ok: true, processed: 0 });
    }

    const db = await getDB();
    if (!db) {
      return NextResponse.json({ ok: false, error: 'D1 binding unavailable' }, { status: 503 });
    }

    const statements: D1PreparedStatement[] = [];
    for (const item of items) {
      let data: Record<string, unknown> = {};
      try {
        data = item.payload ? (JSON.parse(item.payload) as Record<string, unknown>) : {};
      } catch {
        continue;
      }

      if (item.table === 'students') {
        if (item.op === 'delete') {
          statements.push(db.prepare('DELETE FROM students WHERE id = ?').bind(item.recordId));
        } else {
          statements.push(
            db
              .prepare(
                `INSERT INTO students (id, tenant_id, name, student_id_number, class_id, guardian_phone)
                 VALUES (?, ?, ?, ?, ?, ?)
                 ON CONFLICT(id) DO UPDATE SET
                   name = excluded.name,
                   guardian_phone = excluded.guardian_phone`
              )
              .bind(
                String(data.id ?? item.recordId),
                String(data.tenant_id ?? 'default-tenant'),
                String(data.full_name ?? data.name ?? ''),
                String(data.student_code ?? data.student_id_number ?? item.recordId),
                String(data.class_id ?? 'class-1'),
                String(data.guardian_phone ?? '')
              )
          );
        }
      }
    }

    if (statements.length > 0) {
      await db.batch(statements);
    }

    return NextResponse.json({ ok: true, processed: items.length, batchedStatements: statements.length });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Sync failed' },
      { status: 500 }
    );
  }
}
