import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import MobileBottomNav from '@/components/MobileBottomNav';
import { getSiteSettings } from '@/lib/db';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <>
      <Header />
      <main className="site-main overflow-x-clip max-w-full">{children}</main>
      <Footer settings={settings} />
      <FloatingActions settings={settings} />
      <MobileBottomNav settings={settings} />
    </>
  );
}
