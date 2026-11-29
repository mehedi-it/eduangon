'use client';

import { localDb, type LocalStudent } from './localDb';

const studentIndex = new Map<string, { searchText: string; item: LocalStudent }>();

export async function rebuildSearchIndexes(): Promise<void> {
  const students = await localDb.students.toArray();
  studentIndex.clear();
  for (const s of students) {
    studentIndex.set(s.id, {
      searchText: `${s.student_code} ${s.full_name} ${s.full_name_bn || ''} ${s.guardian_phone} ${s.class_name}`.toLowerCase(),
      item: s,
    });
  }
}

export function searchStudentsSync(query: string, limit = 30): LocalStudent[] {
  const q = query.trim().toLowerCase();
  const out: LocalStudent[] = [];
  for (const entry of studentIndex.values()) {
    if (!q || entry.searchText.includes(q)) {
      out.push(entry.item);
      if (out.length >= limit) break;
    }
  }
  return out;
}
