import { NextResponse } from 'next/server';
import { execute, queryFirst } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Record<string, any>;
    const {
      name,
      nameBn,
      type = 'madrasa',
      eiin,
      residentialEnabled = 0,
      dualCalendarEnabled = 0,
      smsGateway,
      smsApiKey,
    } = body;

    const validTypes = ['school', 'madrasa', 'coaching'];
    const safeType = validTypes.includes(type) ? type : 'madrasa';

    const slug = safeType === 'school' ? 'agrani-model' : safeType === 'coaching' ? 'apex-coaching' : 'darul-uloom';
    const tenantId = safeType === 'school' ? 'tenant-school-01' : safeType === 'coaching' ? 'tenant-coaching-01' : 'tenant-madrasa-01';

    // Update D1 database tenant record
    try {
      await execute(
        `UPDATE tenants SET 
          name = COALESCE(?, name),
          name_bn = COALESCE(?, name_bn),
          type = ?,
          eiin_number = COALESCE(?, eiin_number),
          residential_enabled = ?,
          dual_calendar_enabled = ?,
          sms_gateway = COALESCE(?, sms_gateway),
          sms_api_key = COALESCE(?, sms_api_key),
          updated_at = datetime('now')
         WHERE id = ? OR slug = ?;`,
        [
          name,
          nameBn,
          safeType,
          eiin,
          residentialEnabled ? 1 : 0,
          dualCalendarEnabled ? 1 : 0,
          smsGateway,
          smsApiKey,
          tenantId,
          slug,
        ]
      );
    } catch (dbErr) {
      console.warn('D1 tenant update skipped (running in offline/mock context):', dbErr);
    }

    // Set cookie on response
    const response = NextResponse.json({
      success: true,
      edition: safeType,
      tenantId,
      slug,
      message: `Switched active tenant to ${safeType} edition.`,
    });

    response.cookies.set('eduangon_edition', safeType, {
      path: '/',
      maxAge: 31536000,
      sameSite: 'lax',
    });

    return response;
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Setup configuration failed' },
      { status: 500 }
    );
  }
}
