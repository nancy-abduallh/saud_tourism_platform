import { NextResponse } from 'next/server';
import { getMoyasarServerConfig } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const cfg = await getMoyasarServerConfig();
  return NextResponse.json(
    {
      enabled: cfg.paymentEnabled,
      mode: cfg.paymentMode,
      publishableKey: cfg.publishableKey,
      configured: Boolean(cfg.publishableKey && cfg.secretKey),
      allowPayLater: cfg.allowPayLater,
    },
    {
      headers: { 'Cache-Control': 'no-store, max-age=0' },
    },
  );
}
