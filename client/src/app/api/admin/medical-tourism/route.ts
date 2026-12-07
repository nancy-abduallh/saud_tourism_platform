import { NextRequest, NextResponse } from 'next/server';
import { createMedicalCenterAdmin, getMedicalTourismAdminList } from '@/lib/medical-db';

export const revalidate = 0;

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search') || undefined;
    const regionId = searchParams.get('regionId') ? Number(searchParams.get('regionId')) : undefined;
    const townId = searchParams.get('townId') ? Number(searchParams.get('townId')) : undefined;
    const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;
    const limit = searchParams.get('limit') ? Number(searchParams.get('limit')) : 25;

    const data = await getMedicalTourismAdminList({ search, regionId, townId, page, limit });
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

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name || !body.townId || !body.regionId) {
      return NextResponse.json(
        { message: 'اسم المركز، المنطقة، والمدينة حقول مطلوبة' },
        { status: 400 }
      );
    }
    const created = await createMedicalCenterAdmin(body);
    return NextResponse.json(created, { status: 201 });
  } catch (err: any) {
    return NextResponse.json(
      { message: err.message || 'فشل إضافة المركز الطبي' },
      { status: 400 }
    );
  }
}
