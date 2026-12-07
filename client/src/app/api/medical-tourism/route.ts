import { NextResponse } from 'next/server';
import { getMedicalTourismPublicData } from '@/lib/medical-db';

export const revalidate = 0;

export async function GET() {
  try {
    const data = await getMedicalTourismPublicData();
    return NextResponse.json(data, {
      headers: { 'Cache-Control': 'no-store, max-age=0' },
    });
  } catch (err: any) {
    return NextResponse.json(
      { message: err.message || 'فشل تحميل بيانات الشبكة الطبية' },
      { status: 500 }
    );
  }
}
