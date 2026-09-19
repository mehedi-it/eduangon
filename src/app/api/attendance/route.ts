import { NextRequest, NextResponse } from 'next/server';
import { query, execute, generateId } from '@/lib/db';

export const runtime = 'edge';

// GET /api/attendance — Query attendance logs for given date & class
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const tenantId = searchParams.get('tenantId') || 'default-tenant';
    const date = searchParams.get('date') || new Date().toISOString().split('T')[0];

    const sql = `
      SELECT a.*, s.name, s.name_bn, s.roll_number, s.student_id_number
      FROM attendance a
      JOIN students s ON a.student_id = s.id
      WHERE a.tenant_id = ? AND a.date = ?
      ORDER BY s.roll_number ASC
    `;

    const records = await query(sql, [tenantId, date]);
    return NextResponse.json({ success: true, count: records.length, data: records });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Attendance query failed' },
      { status: 500 }
    );
  }
}

// POST /api/attendance — Record punch / biometric attendance
export async function POST(req: NextRequest) {
  try {
    const body: any = await req.json();
    const id = generateId();
    const tenantId = body.tenantId || 'default-tenant';
    const date = body.date || new Date().toISOString().split('T')[0];
    const nowTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    const sql = `
      INSERT INTO attendance (
        id, tenant_id, student_id, date, status, check_in_time, method, device_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(tenant_id, student_id, date) DO UPDATE SET
        status = excluded.status,
        check_in_time = excluded.check_in_time,
        method = excluded.method
    `;

    await execute(sql, [
      id,
      tenantId,
      body.studentId,
      date,
      body.status || 'present',
      body.checkInTime || nowTime,
      body.method || 'biometric',
      body.deviceId || 'DEV-MAIN-GATE',
    ]);

    return NextResponse.json({ success: true, message: 'Attendance recorded' }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Record attendance failed' },
      { status: 500 }
    );
  }
}
