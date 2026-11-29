'use client';

import Dexie, { type Table } from 'dexie';

export interface LocalStudent {
  id: string;
  student_code: string;
  full_name: string;
  full_name_bn?: string;
  class_name: string;
  section?: string;
  guardian_phone: string;
  edition: string;
  updated_at?: string;
}

export interface LocalRecord {
  id: string;
  updated_at?: string;
  [key: string]: unknown;
}

export interface SyncQueueRow {
  id: string;
  table: string;
  op: 'upsert' | 'delete';
  recordId: string;
  payload: string;
  clientUpdatedAt: string;
  status: 'pending' | 'synced';
  syncedAt?: string;
}

export interface MetaStateRow {
  key: string;
  value: string;
  updatedAt: string;
}

export class EduAngonDB extends Dexie {
  users!: Table<LocalRecord, string>;
  students!: Table<LocalStudent, string>;
  attendance!: Table<LocalRecord, string>;
  fees!: Table<LocalRecord, string>;
  fee_payments!: Table<LocalRecord, string>;
  classes!: Table<LocalRecord, string>;
  exams!: Table<LocalRecord, string>;
  sync_queue!: Table<SyncQueueRow, string>;
  meta_state!: Table<MetaStateRow, string>;

  constructor() {
    super('eduangon_erp_db');
    this.version(1).stores({
      users: 'id, email, role',
      students: 'id, student_code, full_name, guardian_phone, class_name, edition',
      attendance: 'id, student_id, date, status',
      fees: 'id, student_id, status, due_date',
      fee_payments: 'id, fee_id, student_id, paid_at',
      classes: 'id, name, edition',
      exams: 'id, name, class_name',
      sync_queue: 'id, table, recordId, status, clientUpdatedAt, syncedAt',
      meta_state: 'key',
    });
  }
}

export const localDb = new EduAngonDB();

export async function initializeLocalDatabase(): Promise<void> {
  const userCount = await localDb.users.count();
  if (userCount === 0) {
    await localDb.users.bulkPut([
      { id: 'usr-principal', email: 'principal@eduangon.com', name: 'Prof. Md. Abdul Karim', role: 'principal' },
      { id: 'usr-teacher', email: 'teacher@eduangon.com', name: 'Fatema Tuz Zohra', role: 'teacher' },
      { id: 'usr-accountant', email: 'accounts@eduangon.com', name: 'Md. Rafiqul Islam', role: 'accountant' },
    ]);
  }
  const studentCount = await localDb.students.count();
  if (studentCount === 0) {
    await localDb.students.bulkPut([
      { id: 'stu-101', student_code: 'EA-2026-001', full_name: 'Tahmid Hasan', full_name_bn: 'তাহমিদ হাসান', class_name: 'Class 8', section: 'A', guardian_phone: '01711000101', edition: 'school' },
      { id: 'stu-102', student_code: 'EA-2026-002', full_name: 'Nusrat Jahan', full_name_bn: 'নুসরাত জাহান', class_name: 'Alim 1st Year', section: 'A', guardian_phone: '01811000102', edition: 'madrasa' },
      { id: 'stu-103', student_code: 'EA-2026-003', full_name: 'Sadia Afrin', full_name_bn: 'সাদিয়া আফরিন', class_name: 'HSC Medical Batch', section: 'Morning', guardian_phone: '01911000103', edition: 'coaching' },
    ]);
  }
}
