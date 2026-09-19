import { NextRequest, NextResponse } from 'next/server';
import { query, execute, generateId } from '@/lib/db';

export const runtime = 'edge';

// GET /api/fees — Query fees, collections or student dues
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const tenantId = searchParams.get('tenantId') || 'default-tenant';
    const studentId = searchParams.get('studentId');

    if (studentId) {
      const sql = `
        SELECT fc.*, fh.name as fee_head_name
        FROM fee_collections fc
        LEFT JOIN fee_heads fh ON fc.fee_head_id = fh.id
        WHERE fc.tenant_id = ? AND fc.student_id = ?
        ORDER BY fc.payment_date DESC
      `;
      const records = await query(sql, [tenantId, studentId]);
      return NextResponse.json({ success: true, count: records.length, data: records });
    }

    // Default: recent collections
    const sql = `
      SELECT fc.*, s.name as student_name, s.student_id_number
      FROM fee_collections fc
      JOIN students s ON fc.student_id = s.id
      WHERE fc.tenant_id = ?
      ORDER BY fc.created_at DESC LIMIT 50
    `;
    const records = await query(sql, [tenantId]);
    return NextResponse.json({ success: true, count: records.length, data: records });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Fee query failed' },
      { status: 500 }
    );
  }
}

// POST /api/fees — Collect payment & generate receipt
export async function POST(req: NextRequest) {
  try {
    const body: any = await req.json();
    const id = generateId();
    const tenantId = body.tenantId || 'default-tenant';
    const receiptNumber = `RCP-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;

    const sql = `
      INSERT INTO fee_collections (
        id, tenant_id, student_id, fee_head_id, amount, discount, fine,
        paid_amount, payment_method, transaction_id, receipt_number, month, year, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await execute(sql, [
      id,
      tenantId,
      body.studentId,
      body.feeHeadId || null,
      body.amount,
      body.discount || 0,
      body.fine || 0,
      body.paidAmount || body.amount,
      body.paymentMethod || 'cash',
      body.transactionId || '',
      receiptNumber,
      body.month || 'November',
      body.year || '2026',
      'paid',
    ]);

    return NextResponse.json({
      success: true,
      receiptNumber,
      message: 'Payment collected successfully',
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Payment processing failed' },
      { status: 500 }
    );
  }
}
