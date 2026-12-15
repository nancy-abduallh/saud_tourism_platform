import { NextResponse } from 'next/server';
import { getSiteSettings } from '@/lib/db';

export const revalidate = 0;

export async function GET() {
  const settings = await getSiteSettings();
  const {
    moyasarSecretKey: _secret,
    moyasarWebhookVerificationCode: _whCode,
    moyasarWebhookVerificationAt: _whAt,
    ...publicSettings
  } = settings;
  return NextResponse.json(publicSettings, {
    headers: {
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}
