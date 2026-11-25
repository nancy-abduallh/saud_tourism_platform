import { NextResponse } from 'next/server';
import { getBnplServerConfig, getMoyasarServerConfig } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const [cfg, bnpl] = await Promise.all([
    getMoyasarServerConfig(),
    getBnplServerConfig(),
  ]);

  return NextResponse.json(
    {
      enabled: cfg.paymentEnabled,
      mode: cfg.paymentMode,
      publishableKey: cfg.publishableKey,
      configured: Boolean(cfg.publishableKey && cfg.secretKey),
      allowPayLater: cfg.allowPayLater,
      bnpl: {
        tamara: {
          enabled: bnpl.tamaraEnabled,
          configured: Boolean(bnpl.tamaraApiToken),
        },
        tabby: {
          enabled: bnpl.tabbyEnabled,
          configured: Boolean(bnpl.tabbyPublicKey && bnpl.tabbySecretKey),
        },
        mispay: {
          enabled: bnpl.mispayEnabled,
          configured: Boolean(bnpl.mispayAppId && bnpl.mispayAppSecret),
        },
      },
    },
    {
      headers: { 'Cache-Control': 'no-store, max-age=0' },
    },
  );
}
