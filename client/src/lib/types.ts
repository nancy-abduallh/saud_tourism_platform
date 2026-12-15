export type Category = 'LUXURY' | 'VIP' | 'UMRAH' | 'DESERT' | 'WELLNESS';

export const CATEGORY_LABEL: Record<Category, string> = {
  LUXURY: 'فاخر',
  VIP: 'كبار الشخصيات',
  UMRAH: 'عمرة ملكية',
  DESERT: 'تخييم فاخر',
  WELLNESS: 'سياحة علاجية واستشفاء',
};

export interface Destination { id: number; slug: string; name: string; nameEn?: string | null; tagline: string; description: string; image: string }
export interface HeroSlide { id: number; title: string; titleEn?: string | null; subtitle?: string | null; image: string; ctaText: string; ctaLink: string }
export interface PackageSummary {
  id: number; slug: string; title: string; titleEn?: string | null; summary: string; priceSar: number;
  days: number; nights: number; rating: number; coverImage: string; badges?: string | null;
  category: Category; isFeatured: boolean; destination: { name: string; slug: string };
}
export interface PackageDetail extends PackageSummary {
  description: string; maxGuests: number;
  images: { id: number; url: string }[];
  inclusions: { id: number; text: string }[];
  itinerary: { id: number; dayNumber: number; title: string; description: string }[];
}
export interface VipService { id: number; title: string; description: string; icon: string }
export interface Review { id: number; name: string; location?: string | null; rating: number; comment: string }
export interface PublicStats {
  happyGuests: number;
  exclusiveExperiences: number;
  averageRating: number;
  vipConcierge: string;
}

export type PaymentStatus = 'UNPAID' | 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';

export interface SiteSettings {
  instagramUrl: string;
  twitterUrl: string;
  youtubeUrl: string;
  tiktokUrl: string;
  snapchatUrl: string;
  linkedinUrl: string;
  whatsappNumber: string;
  whatsappMessage?: string;
  phone: string;
  email: string;
  address: string;
  workingHours: string;
  footerDescription: string;
  copyrightText: string;
  ownerName?: string;
  ownerTitle?: string;
  ownerMessage?: string;
  ownerImage?: string;
  // Payment Gateway Settings (Moyasar + BNPL Partners)
  paymentEnabled?: boolean;
  paymentMode?: 'test' | 'live';
  moyasarPublishableKey?: string;
  moyasarSecretKey?: string;
  hasMoyasarSecretKey?: boolean;
  moyasarWebhookVerificationCode?: string;
  moyasarWebhookVerificationAt?: string;
  allowPayLater?: boolean;
  // Installment / BNPL Gateways (Tabby, Tamara, MISpay)
  tamaraEnabled?: boolean;
  tamaraApiToken?: string;
  hasTamaraApiToken?: boolean;
  tabbyEnabled?: boolean;
  tabbyPublicKey?: string;
  tabbySecretKey?: string;
  hasTabbySecretKey?: boolean;
  tabbyMerchantCode?: string;
  mispayEnabled?: boolean;
  mispayAppId?: string;
  mispayAppSecret?: string;
  hasMispayAppSecret?: boolean;
}

export interface Branch {
  id: number;
  name: string;
  nameEn?: string | null;
  city: string;
  region: string;
  address?: string | null;
  phone?: string | null;
  whatsapp?: string | null;
  email?: string | null;
  managerName?: string | null;
  workingHours?: string | null;
  description?: string | null;
  mapUrl?: string | null;
  isMain?: boolean;
  isActive: boolean;
  sortOrder?: number;
}

export const BRANCH_REGIONS = [
  'الكل',
  'المنطقة الوسطى',
  'المنطقة الغربية',
  'المنطقة الشمالية',
  'المنطقة الجنوبية',
  'المنطقة الشرقية',
] as const;

export type LiveStreamStatus = 'UPCOMING' | 'LIVE' | 'ENDED';

export interface LiveStreamSettings {
  id?: number;
  isLive: boolean;
  status: LiveStreamStatus;
  title: string;
  subtitle?: string | null;
  scheduledAt: string;
  streamUrl: string;
  streamPlatform: 'youtube' | 'vimeo' | 'custom';
  recordingUrl?: string | null;
  bannerEnabled: boolean;
  showInNavbar?: boolean;
  bannerText: string;
  allowComments: boolean;
  viewerCount?: number;
  autoDetectViewers?: boolean;
  heroBadge?: string | null;
}

export interface LiveCongratulation {
  id: number;
  senderName: string;
  branchOrCity: string;
  message: string;
  createdAt: string;
  isApproved: boolean;
}

export interface LiveAgendaItem {
  id: number;
  time: string;
  title: string;
  description: string;
  sortOrder: number;
}

/* ==========================================================================
   HOMEPAGE SECTIONS CONFIGURATION & MANAGEMENT
   ========================================================================== */

export interface HomeSectionsVisibility {
  hero: boolean;
  valueProps: boolean;
  stayTypes: boolean;
  trendingDestinations: boolean;
  exploreCities: boolean;
  medicalTourism: boolean;
  marquee: boolean;
  quickTripPlanner: boolean;
  weekendDeals: boolean;
  featuredPackages: boolean;
  popularStays: boolean;
  vipClubBanner: boolean;
  stats: boolean;
  vipServices: boolean;
  ownerMessage: boolean;
  branches: boolean;
  travelRoutes: boolean;
  whyUs: boolean;
  howItWorks: boolean;
  paymentPartners: boolean;
  testimonials: boolean;
  ctaBanner: boolean;
}

export interface ValuePropItem {
  id: string;
  title: string;
  description: string;
  badge: string;
  color: string;
  icon: string;
}

export interface StayTypeItem {
  id: string;
  title: string;
  subtitle: string;
  count: string;
  image: string;
  href: string;
  badge: string;
  icon: string;
}

export interface ExploreCityItem {
  id: string;
  name: string;
  title: string;
  count: string;
  image: string;
  href: string;
  badge: string;
}

export interface WeekendDealItem {
  id: number;
  title: string;
  destination: string;
  duration: string;
  originalPrice: string;
  dealPrice: string;
  discount: string;
  rating: string;
  ratingLabel: string;
  reviewsCount: string;
  image: string;
  features: string[];
  badge: string;
}

export interface PopularStayItem {
  id: number;
  name: string;
  city: string;
  region: string;
  rating: string;
  ratingLabel: string;
  reviewsCount: string;
  price: string;
  image: string;
  badge: string;
  highlights: string;
}

export interface TripPlannerItem {
  id: string;
  name: string;
  region: string;
  travelTime: string;
  priceFrom: string;
  image: string;
  rating: string;
  badge: string;
}

export interface TripPlannerCategory {
  id: string;
  label: string;
  icon: string;
  items: TripPlannerItem[];
}

export interface RouteItem {
  to: string;
  type: string;
  duration: string;
  priceFrom: string;
  icon: string;
  badge: string;
  slug: string;
}

export interface TravelRouteDeparture {
  city: string;
  label: string;
  routes: RouteItem[];
}

export interface VipBannerConfig {
  badge: string;
  title: string;
  subtitle: string;
  perks: { title: string; desc: string }[];
  ctaText: string;
  ctaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
}

export interface MedicalDestinationItem {
  id: string;
  name: string;
  title: string;
  region: string;
  description: string;
  highlights: string[];
  image: string;
  badge: string;
  tag: string;
  featuredQuote: string;
  bestFor: string;
}

export interface MedicalHeroConfig {
  badge?: string;
  title?: string;
  subtitle?: string;
  whatsappPhone?: string;
}

export interface HomeSectionsData {
  visibility: HomeSectionsVisibility;
  valueProps: ValuePropItem[];
  stayTypes: StayTypeItem[];
  exploreCities: ExploreCityItem[];
  weekendDeals: WeekendDealItem[];
  popularStays: PopularStayItem[];
  tripPlanner: TripPlannerCategory[];
  travelRoutes: TravelRouteDeparture[];
  vipBanner: VipBannerConfig;
  medicalDestinations?: MedicalDestinationItem[];
  medicalHero?: MedicalHeroConfig;
}
