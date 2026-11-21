import Link from 'next/link';
import SectionTitle from './SectionTitle';
import PackageCard from './PackageCard';
import { Reveal, Stagger, StaggerItem } from './Reveal';
import type { PackageSummary } from '@/lib/types';

export default function FeaturedPackages({ packages }: { packages: PackageSummary[] }) {
  if (!packages.length) return null;
  return (
    <section className="bg-slate-50 py-14 md:py-28">
      <div className="container-x">
        <SectionTitle eyebrow="CURATED LUXURY PACKAGES" title="باقات وتجارب سياحية استثنائية" subtitle="رحلات مصممة بعناية لتلبي تطلعات النخبة في أرجاء المملكة" />
        <Stagger className="flex md:grid overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory pb-4 -mx-4 px-4 md:mx-0 md:px-0 gap-4 md:gap-5 lg:gap-6 md:grid-cols-2 lg:grid-cols-4 touch-scroll">
          {packages.map((p) => (
            <StaggerItem key={p.id} className="w-[84vw] max-w-[320px] shrink-0 md:w-auto snap-center">
              <PackageCard pkg={p} />
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-8 md:mt-14 text-center">
          <Link href="/packages" className="btn-outline !border-navy-900 !text-navy-900 hover:!bg-navy-900 hover:!text-gold-300 w-full sm:w-auto">
            عرض جميع الباقات
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
