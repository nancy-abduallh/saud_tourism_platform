import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NativeFooter from '@/components/NativeFooter';
import FloatingActions from '@/components/FloatingActions';
import MobileBottomNav from '@/components/MobileBottomNav';
import { getSiteSettings } from '@/lib/db';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <>
      <Header />
      <main className="site-main overflow-x-clip max-w-full">{children}</main>

      {/* Website footer (hidden inside the Capacitor app via globals.css) */}
      <div className="web-footer">
        <Footer settings={settings} />
      </div>

      {/* App-style footer (shown only inside the Capacitor app) */}
      <div className="native-footer">
        <NativeFooter settings={settings} />
      </div>

      <FloatingActions settings={settings} />
      <MobileBottomNav settings={settings} />
    </>
  );
}