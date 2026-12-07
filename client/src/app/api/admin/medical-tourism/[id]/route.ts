import { NextRequest, NextResponse } from 'next/server';
import { deleteMedicalCenterAdmin, updateMedicalCenterAdmin } from '@/lib/medical-db';

export const revalidate = 0;

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const updated = await updateMedicalCenterAdmin(id, body);
    return NextResponse.json(updated);
  } catch (err: any) {
    return NextResponse.json(
      { message: err.message || 'فشل تحديث المركز الطبي' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const result = await deleteMedicalCenterAdmin(id);
    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json(
      { message: err.message || 'فشل حذف المركز الطبي' },
      { status: 400 }
    );
  }
}
