import { NextRequest, NextResponse } from 'next/server';
import { getDB, query, execute, generateId } from '@/lib/db';

export const runtime = 'edge';

// GET /api/students — List students with optional search/class filter
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const tenantId = searchParams.get('tenantId') || 'default-tenant';
    const classId = searchParams.get('classId');
    const search = searchParams.get('search');

    let sql = 'SELECT * FROM students WHERE tenant_id = ?';
    const params: unknown[] = [tenantId];

    if (classId) {
      sql += ' AND class_id = ?';
      params.push(classId);
    }

    if (search) {
      sql += ' AND (name LIKE ? OR student_id_number LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    sql += ' ORDER BY roll_number ASC LIMIT 100';

    const students = await query(sql, params);
    return NextResponse.json({ success: true, count: students.length, data: students });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Database query failed' },
      { status: 500 }
    );
  }
}

// POST /api/students — Register new student
export async function POST(req: NextRequest) {
  try {
    const body: any = await req.json();
    const id = generateId();
    const tenantId = body.tenantId || 'default-tenant';

    const sql = `
      INSERT INTO students (
        id, tenant_id, student_id_number, name, name_bn, class_id,
        roll_number, date_of_birth, gender, blood_group, father_name,
        father_phone, present_address, is_residential
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await execute(sql, [
      id,
      tenantId,
      body.studentIdNumber || `ST-${Date.now().toString().slice(-5)}`,
      body.name,
      body.nameBn || '',
      body.classId || 'default-class',
      body.rollNumber || 1,
      body.dob || '',
      body.gender || 'male',
      body.bloodGroup || 'A+',
      body.fatherName || '',
      body.fatherPhone || '',
      body.presentAddress || '',
      body.isResidential ? 1 : 0,
    ]);

    return NextResponse.json({ success: true, id, message: 'Student successfully registered' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Insert student failed' },
      { status: 500 }
    );
  }
}
