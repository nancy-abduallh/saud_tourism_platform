'use client';

import { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { Network } from '@capacitor/network';
import { PushNotifications } from '@capacitor/push-notifications';
import { Share } from '@capacitor/share';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';

declare global {
  interface Window {
    __saNativeShare?: (opts: { title?: string; text?: string; url?: string }) => Promise<boolean>;
  }
}

export default function CapacitorBridge() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    // Scope native-only layout styles to the Capacitor app. The public website
    // keeps its existing responsive header, footer and bottom navigation.
    // (An inline script in app/layout.tsx adds the same classes earlier, before first paint.)
    const platform = Capacitor.getPlatform(); // 'android' | 'ios'
    const root = document.documentElement;
    root.classList.add('capacitor-native', `capacitor-${platform}`);

    let cancelled = false;
    const handles: Array<{ remove: () => Promise<void> }> = [];

    const setup = async () => {
      try {
        // Style.Dark = light (white) icons for a dark navy background.
        await StatusBar.setStyle({ style: Style.Dark });
        // Android: status/navigation bar colors and insets are handled in MainActivity.java.
        // iOS: the web view is full-screen; CSS uses env(safe-area-inset-*).
      } catch {
        // Ignore status bar errors on unsupported environments
      }

      try {
        await SplashScreen.hide();
      } catch {
        // Ignore splash errors
      }

      try {
        const status = await Network.getStatus();
        if (!cancelled) setOffline(!status.connected);

        const netHandle = await Network.addListener('networkStatusChange', (next) => {
          if (!cancelled) setOffline(!next.connected);
        });
        handles.push(netHandle);
      } catch {
        // Ignore network listener errors
      }

      try {
        const backHandle = await CapApp.addListener('backButton', ({ canGoBack }) => {
          if (canGoBack && window.history.length > 1) {
            window.history.back();
          } else {
            CapApp.exitApp();
          }
        });
        handles.push(backHandle);
      } catch {
        // Ignore back button listener errors
      }

      try {
        const perm = await PushNotifications.checkPermissions();
        if (perm.receive === 'prompt') {
          await PushNotifications.requestPermissions();
        }
        if (perm.receive === 'granted') {
          await PushNotifications.register();
        }
      } catch {
        // Push notifications require APNs/FCM configuration in native projects
      }
    };

    setup();

    window.__saNativeShare = async ({ title, text, url }) => {
      try {
        await Share.share({
          title: title || 'SA للسياحة',
          text: text || 'اكتشف أرقى الباقات والتجارب السياحية في المملكة',
          url: url || window.location.href,
          dialogTitle: 'مشاركة عبر SA للسياحة',
        });
        return true;
      } catch {
        return false;
      }
    };

    const onTap = (ev: MouseEvent) => {
      const target = ev.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('button, a[href], [role="button"]')) {
        Haptics.impact({ style: ImpactStyle.Light }).catch(() => { });
      }
    };
    document.addEventListener('click', onTap, { passive: true });

    return () => {
      cancelled = true;
      root.classList.remove('capacitor-native', `capacitor-${platform}`);
      document.removeEventListener('click', onTap);
      for (const h of handles) {
        h.remove().catch(() => { });
      }
    };
  }, []);

  if (!offline) return null;

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#060D1F]/95 p-6 text-center backdrop-blur-md"
    >
      <div className="w-full max-w-sm rounded-3xl border border-[#D9B563]/40 bg-[#0A1631] p-7 shadow-2xl">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#D9B563]/60 bg-[#D9B563]/15 text-xl font-black text-[#E8CF8A]">
          SA
        </div>
        <h2 className="mb-2 text-lg font-extrabold text-white">انقطع الاتصال بالإنترنت</h2>
        <p className="mb-5 text-sm leading-relaxed text-[#B3C3EA]">
          يرجى التحقق من اتصال الشبكة للمتابعة داخل تطبيق SA للسياحة.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="w-full rounded-xl bg-gradient-to-r from-[#FFF0B8] via-[#DFB34F] to-[#F9E59D] px-5 py-3 text-sm font-black text-[#060D1F]"
        >
          إعادة المحاولة
        </button>
      </div>
    </div>
  );
}