import React, { useEffect, useRef, useState } from 'react';
import {
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { FooterAccordion } from './FooterAccordion';
import { MobileRail } from './MobileRail';
import { Reveal } from './Reveal';
import {
  BRAND,
  CATEGORIES,
  CHOCOLATE_ITEMS,
  DECOR_ITEMS,
  FLOWER_ITEMS,
  MILESTONES,
  type CategoryId,
  type ProductItem,
} from '../data/nawalContent';

interface OptionTwoHomeProps {
  totalEnquiryCount: number;
  onSelectItem: (item: ProductItem) => void;
  onOpenGallery: (cat: CategoryId | 'all') => void;
  onOpenEnquiry: () => void;
  onOpenContact: (subject?: string, emailPrefill?: string) => void;
  onOpenAbout: () => void;
}

const FTD_NAV_LINKS: { label: string; action: 'top' | 'about' | 'contact' | CategoryId }[] = [
  { label: 'HOME', action: 'top' },
  { label: 'ABOUT US', action: 'about' },
  { label: 'ARTISTIC FLOWERS', action: 'flowers' },
  { label: 'EXQUISITE CHOCOLATES', action: 'chocolates' },
  { label: 'SENSUAL FOOD', action: 'food' },
  { label: 'HOME DECOR', action: 'homedecor' },
  { label: 'GIFTS & GIVEAWAYS', action: 'gifts' },
  { label: 'EVENT DESIGN', action: 'events' },
  { label: 'CONTACT US', action: 'contact' },
];

const FEATURED_FLOWERS = [
  FLOWER_ITEMS[0], // Lavender Rose & Hydrangea
  FLOWER_ITEMS[1], // Coral Rose Sculpture
  FLOWER_ITEMS[2], // Blush & Violet Hydrangea
  FLOWER_ITEMS[3], // Ivory Candelabra Centerpiece
];

const SIGNATURE_FOUR_CATEGORIES: { id: CategoryId; label: string; image: string }[] = [
  { id: 'flowers', label: 'Artistic Flowers', image: '/assets/nawal/flower_15.jpg' },
  { id: 'chocolates', label: 'Exquisite Chocolates', image: '/assets/nawal/chocolate_01.jpg' },
  { id: 'gifts', label: 'Gifts & Giveaways', image: '/assets/nawal/flower_10.jpg' },
  { id: 'homedecor', label: 'Home Decor', image: '/assets/nawal/decor_01.jpg' },
];

const CHOCOLATES_AND_DECOR: ProductItem[] = [
  CHOCOLATE_ITEMS[3], // Orchid & Gold Chocolate Tray
  CHOCOLATE_ITEMS[2], // Celebration Presentation Tray
  DECOR_ITEMS[1], // Candlelit Glass Cylinders
  DECOR_ITEMS[3], // Candelabra & Pedestal Urn
];

const HERITAGE_CARDS = [
  {
    quote:
      '“The hallmark of luxurious flowers since 1989. Each and every flower arrangement is hand-crafted and individually styled.”',
    title: 'Artistic Flowers',
    meta: 'Since 1989',
    category: 'flowers' as CategoryId,
  },
  {
    quote:
      '“A tranquil place on the 1st floor with exclusive tea creations by Dammann Frères Paris and Venetian artisan coffee beans.”',
    title: 'Sensual Food',
    meta: '1st Floor Lounge',
    category: 'food' as CategoryId,
  },
  {
    quote:
      '“Our collection of vases and home decor ranges from classic to modern and from opulent to minimalistic.”',
    title: 'Home Decor',
    meta: 'Sourced Worldwide',
    category: 'homedecor' as CategoryId,
  },
];

export function OptionTwoHome({
  totalEnquiryCount,
  onSelectItem,
  onOpenGallery,
  onOpenEnquiry,
  onOpenContact,
  onOpenAbout,
}: OptionTwoHomeProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [footerEmail, setFooterEmail] = useState('');
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const lastScrollYRef = useRef(0);
  const overlaySectionRef = useRef<HTMLElement>(null);
  const overlayBgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    lastScrollYRef.current = Math.max(0, window.scrollY);

    const update = () => {
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollYRef.current;

      setHeaderScrolled(currentY > 36);

      if (currentY <= 80) {
        setHeaderHidden(false);
        lastScrollYRef.current = currentY;
      } else if (delta > 6 && currentY > 180) {
        setHeaderHidden(true);
        lastScrollYRef.current = currentY;
      } else if (delta < -6) {
        setHeaderHidden(false);
        lastScrollYRef.current = currentY;
      }

      if (prefersReduced || !overlaySectionRef.current || !overlayBgRef.current) return;
      const rect = overlaySectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = (rect.top + rect.height / 2 - vh / 2) / (vh + rect.height);
      const offset = Math.max(-16, Math.min(16, progress * -32));
      overlayBgRef.current.style.transform = `translate3d(0, ${offset}px, 0) scale(1.05)`;
    };

    const onScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNavAction = (action: 'top' | 'about' | 'contact' | CategoryId) => {
    setMobileMenuOpen(false);
    if (action === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'about') {
      onOpenAbout();
    } else if (action === 'contact') {
      onOpenContact();
    } else {
      onOpenGallery(action);
    }
  };

  const handleFooterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenContact('', footerEmail.trim());
    setFooterEmail('');
  };

  return (
    <div id="top" className="option-ftd min-h-screen overflow-x-clip bg-white text-[#4A3D34]">
      {/* 1. Slim Top Promo Strip — soft Nawal neutral tint matching FTD top strip */}
      <div className="bg-[#E7E2DD] text-[#4A3D34]">
        <div className="mx-auto flex min-h-[32px] max-w-[1440px] items-center justify-center px-3 py-1">
          <button
            type="button"
            onClick={() => onOpenContact()}
            className="max-w-full cursor-pointer truncate text-[11px] font-medium underline decoration-[#5A4A40]/60 underline-offset-2 transition-opacity hover:opacity-75"
          >
            Manama, Kingdom of Bahrain — Since 1989
          </button>
        </div>
      </div>

      {/* 2. Classic Two-Row Dark Header — solid Nawal deep taupe #5A4A40 */}
      <header
        className={`sticky top-0 z-40 bg-[#5A4A40] text-white transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none will-change-transform focus-within:pointer-events-auto focus-within:translate-y-0 ${
          headerHidden
            ? 'pointer-events-none -translate-y-full shadow-none'
            : headerScrolled
            ? 'translate-y-0 shadow-[0_10px_28px_-14px_rgba(47,38,33,0.52)]'
            : 'translate-y-0 shadow-sm'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          {/* Row 1: Center original logo (white-inverted) + Right utilities */}
          <div className="grid h-[64px] grid-cols-3 items-center sm:h-[72px]">
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="flex h-10 w-10 cursor-pointer items-center justify-center text-white lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center justify-center">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-label="Nawal Flowers — Since 1989"
                className="flex items-center justify-center"
              >
                <img
                  src={BRAND.logo}
                  alt="Nawal Flowers Since 1989"
                  className="h-[44px] w-auto object-contain brightness-0 invert sm:h-[52px]"
                />
              </a>
            </div>

            <div className="flex items-center justify-end gap-4 text-[10px] font-medium tracking-[0.1em] sm:gap-5 sm:text-[11px]">
              <button
                type="button"
                onClick={() => onOpenGallery('all')}
                className="hidden cursor-pointer items-center gap-1 whitespace-nowrap uppercase text-white/90 transition-opacity hover:text-white md:inline-flex"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Search</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenAbout()}
                className="hidden cursor-pointer whitespace-nowrap uppercase text-white/90 transition-opacity hover:text-white sm:inline-block"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => onOpenContact()}
                className="hidden cursor-pointer whitespace-nowrap uppercase text-white/90 transition-opacity hover:text-white md:inline-block"
              >
                Help
              </button>
              <button
                type="button"
                onClick={onOpenEnquiry}
                aria-label={`Open enquiry bag (${totalEnquiryCount} items)`}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap uppercase text-white transition-opacity hover:opacity-80"
              >
                <ShoppingBag className="h-4 w-4 stroke-[1.6]" />
                <span className="hidden sm:inline">Enquiry</span>
                {totalEnquiryCount > 0 && (
                  <span className="inline-flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-white px-1 text-[9px] font-semibold tabular-nums text-[#5A4A40]">
                    {totalEnquiryCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Row 2: Centered uppercase original navigation bar */}
          <nav
            aria-label="Primary categories"
            className="hidden items-center justify-center gap-6 border-t border-white/10 py-3 lg:flex xl:gap-8"
          >
            {FTD_NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleNavAction(link.action)}
                className="nawal-nav-link cursor-pointer whitespace-nowrap pb-0.5 text-[11px] font-medium tracking-[0.11em] text-white/90 transition-colors duration-300 hover:text-white"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          className="animate-backdrop-in fixed inset-0 z-50 bg-[#3A312B]/50 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="animate-drawer-left flex h-full w-[82%] max-w-[320px] flex-col bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E8E3DE] pb-4">
              <img src={BRAND.logo} alt="Nawal Flowers" className="h-10 w-auto" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#5A4A40]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-5 flex flex-col divide-y divide-[#F4F2F0]">
              {FTD_NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavAction(link.action)}
                  className="cursor-pointer py-3 text-left text-[12px] font-medium tracking-[0.1em] text-[#4A3D34]"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* 3. Secondary Sand Sub-Bar mirroring FTD "Track Your Order" strip */}
      <div className="bg-[#DDD7D2] text-[#4A3D34]">
        <div className="mx-auto flex h-[34px] max-w-[1440px] items-center justify-center px-4 text-[11px] font-medium">
          <a
            href={BRAND.contact.telHref}
            className="truncate underline decoration-[#5A4A40]/50 underline-offset-2 transition-opacity hover:opacity-75"
          >
            {BRAND.contact.addressLine1}, {BRAND.contact.addressLine2} · {BRAND.contact.tel}
          </a>
        </div>
      </div>

      <main>
        {/* 4. 50/50 Full-Bleed Split Hero Banner */}
        <section className="grid w-full grid-cols-1 lg:grid-cols-2">
          <div className="group relative min-h-[340px] overflow-hidden bg-[#E5E0DC] sm:min-h-[440px] lg:min-h-[520px]">
            <img
              src="/assets/nawal/slide02.jpg"
              alt="Blush and ivory roses wrapped in lace by Nawal Flowers"
              referrerPolicy="no-referrer"
              className="hero-ken-burns h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          </div>

          <div className="flex flex-col items-center justify-center bg-[#E9E4DF] px-8 py-14 text-center sm:px-14 lg:px-20">
            <div className="animate-hero-copy max-w-[440px]">
              <h1 className="font-classic text-[36px] font-normal leading-[1.18] text-[#4A3D34] sm:text-[44px]">
                Welcome to Nawal Flowers
              </h1>
              <p className="mt-4 text-[14px] leading-relaxed text-[#595B5A]">
                Founded and managed by {BRAND.founder} with a deeply-rooted passion for
                flowers and chocolates.
              </p>
              <button
                type="button"
                onClick={() => onOpenGallery('flowers')}
                className="mt-7 inline-flex h-[42px] cursor-pointer items-center justify-center rounded-full bg-[#5A4A40] px-8 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#4A3D34] active:translate-y-0 active:scale-[0.985]"
              >
                Explore Flowers
              </button>
            </div>
          </div>
        </section>

        {/* 5. 4-Column Square Product Grid — Artistic Flowers */}
        <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 md:py-20">
          <Reveal variant="up">
            <h2 className="text-center font-classic text-[32px] font-normal text-[#4A3D34] sm:text-[38px]">
              Artistic Flowers
            </h2>
          </Reveal>

          <div className="mt-10">
            <MobileRail
              label="Artistic Flowers"
              variant="solid"
              arrowsVisibilityClass="md:hidden"
              trackClassName="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:gap-x-7 md:gap-y-9 md:overflow-visible md:pb-0"
            >
              {FEATURED_FLOWERS.map((item, idx) => (
                <Reveal
                  key={item.id}
                  variant="up"
                  delay={idx * 70}
                  className="w-[72vw] max-w-[272px] shrink-0 snap-start md:w-auto md:max-w-none"
                >
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="group flex w-full cursor-pointer flex-col text-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
                  >
                    <div className="aspect-square w-full overflow-hidden bg-[#F4F2F0]">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <span className="mt-3.5 text-[14px] font-normal text-[#4A3D34] transition-colors duration-300 group-hover:text-[#9E8677]">
                      {item.title}
                    </span>
                    <span className="mt-0.5 text-[13px] text-[#595B5A]">
                      {item.subtitle}
                    </span>
                    <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.1em] text-[#838584]">
                      Hand-Crafted Since 1989
                    </span>
                  </button>
                </Reveal>
              ))}
            </MobileRail>
          </div>

          <Reveal variant="up" delay={120}>
            <div className="mt-11 flex justify-center">
              <button
                type="button"
                onClick={() => onOpenGallery('flowers')}
                className="inline-flex h-[42px] cursor-pointer items-center justify-center rounded-full bg-[#5A4A40] px-9 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4A3D34] active:translate-y-0 active:scale-[0.985]"
              >
                View All Artistic Flowers
              </button>
            </div>
          </Reveal>
        </section>

        {/* 6. Full-Bleed Centered Overlay Banner */}
        <section
          ref={overlaySectionRef}
          className="relative flex min-h-[360px] w-full items-center justify-center overflow-hidden bg-[#E9E4DF] px-5 py-14 sm:min-h-[420px]"
        >
          <img
            ref={overlayBgRef}
            src="/assets/nawal/parallax_home_banner.jpg"
            alt="Soft pink ranunculus and sweet pea bouquet"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full scale-[1.05] object-cover object-center will-change-transform"
          />
          <Reveal variant="scale" className="relative z-10 w-full max-w-[660px]">
            <div className="bg-[#F4F2F0]/90 px-8 py-12 text-center backdrop-blur-[2px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 sm:px-14 sm:py-14">
              <h2 className="font-classic text-[30px] font-normal leading-snug text-[#4A3D34] sm:text-[38px]">
                {BRAND.founder}
              </h2>
              <p className="mx-auto mt-3 max-w-[500px] text-[14px] leading-relaxed text-[#595B5A]">
                “{BRAND.founderQuote}”
              </p>
              <button
                type="button"
                onClick={onOpenAbout}
                className="mt-7 inline-flex h-[42px] cursor-pointer items-center justify-center rounded-full bg-[#5A4A40] px-8 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4A3D34] active:translate-y-0 active:scale-[0.985]"
              >
                Our Story
              </button>
            </div>
          </Reveal>
        </section>

        {/* 7. 4-Column Square Category Grid — Our Collections */}
        <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 md:py-20">
          <Reveal variant="up">
            <h2 className="text-center font-classic text-[32px] font-normal text-[#4A3D34] sm:text-[38px]">
              Our Collections
            </h2>
          </Reveal>

          <div className="mt-10">
            <MobileRail
              label="Our Collections"
              variant="solid"
              arrowsVisibilityClass="md:hidden"
              trackClassName="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:gap-7 md:overflow-visible md:pb-0"
            >
              {SIGNATURE_FOUR_CATEGORIES.map((cat, idx) => (
                <Reveal
                  key={cat.id}
                  variant="up"
                  delay={idx * 70}
                  className="w-[72vw] max-w-[272px] shrink-0 snap-start md:w-auto md:max-w-none"
                >
                  <button
                    type="button"
                    onClick={() => onOpenGallery(cat.id)}
                    className="group flex w-full cursor-pointer flex-col items-center text-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
                  >
                    <div className="aspect-square w-full overflow-hidden bg-[#F4F2F0]">
                      <img
                        src={cat.image}
                        alt={cat.label}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <span className="mt-3.5 text-[14px] font-normal text-[#4A3D34] transition-colors duration-300 group-hover:text-[#9E8677]">
                      {cat.label}
                    </span>
                  </button>
                </Reveal>
              ))}
            </MobileRail>
          </div>
        </section>

        {/* 8. 50/50 Split Banner #2 — Exquisite Chocolates */}
        <section className="grid w-full grid-cols-1 lg:grid-cols-2">
          <div className="group relative min-h-[340px] overflow-hidden bg-[#E5E0DC] sm:min-h-[420px] lg:min-h-[480px]">
            <img
              src={BRAND.storyFeatureImage}
              alt={BRAND.storyFeatureAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
          </div>
          <div className="flex flex-col items-center justify-center bg-[#E9E4DF] px-8 py-14 text-center sm:px-14 lg:px-20">
            <Reveal variant="up" className="max-w-[440px]">
              <h2 className="font-classic text-[34px] font-normal leading-tight text-[#4A3D34] sm:text-[42px]">
                Exquisite Chocolates
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed text-[#595B5A]">
                Loved, melted, formed and finished in France — classic roasted nuts,
                pistachio and caramel, delicious dragees, and forest berry truffles.
              </p>
              <button
                type="button"
                onClick={() => onOpenGallery('chocolates')}
                className="mt-7 inline-flex h-[42px] cursor-pointer items-center justify-center rounded-full bg-[#5A4A40] px-8 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4A3D34] active:translate-y-0 active:scale-[0.985]"
              >
                View Chocolates
              </button>
            </Reveal>
          </div>
        </section>

        {/* 9. 4-Column Square Product Grid #2 — Chocolates & Home Decor */}
        <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 md:py-20">
          <Reveal variant="up">
            <h2 className="text-center font-classic text-[32px] font-normal text-[#4A3D34] sm:text-[38px]">
              Chocolates &amp; Home Decor
            </h2>
          </Reveal>

          <div className="mt-10">
            <MobileRail
              label="Chocolates and Home Decor"
              variant="solid"
              arrowsVisibilityClass="md:hidden"
              trackClassName="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:gap-x-7 md:gap-y-9 md:overflow-visible md:pb-0"
            >
              {CHOCOLATES_AND_DECOR.map((item, idx) => (
                <Reveal
                  key={item.id}
                  variant="up"
                  delay={idx * 70}
                  className="w-[72vw] max-w-[272px] shrink-0 snap-start md:w-auto md:max-w-none"
                >
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="group flex w-full cursor-pointer flex-col text-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
                  >
                    <div className="aspect-square w-full overflow-hidden bg-[#F4F2F0]">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <span className="mt-3.5 text-[14px] font-normal text-[#4A3D34] transition-colors duration-300 group-hover:text-[#9E8677]">
                      {item.title}
                    </span>
                    <span className="mt-0.5 text-[13px] text-[#595B5A]">
                      {item.categoryLabel}
                    </span>
                    <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.1em] text-[#838584]">
                      Bespoke Presentation
                    </span>
                  </button>
                </Reveal>
              ))}
            </MobileRail>
          </div>

          <Reveal variant="up" delay={120}>
            <div className="mt-11 flex justify-center">
              <button
                type="button"
                onClick={() => onOpenGallery('all')}
                className="inline-flex h-[42px] cursor-pointer items-center justify-center rounded-full bg-[#5A4A40] px-9 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4A3D34] active:translate-y-0 active:scale-[0.985]"
              >
                Explore All Collections
              </button>
            </div>
          </Reveal>
        </section>

        {/* 10. 50/50 Dark Split Feature Banner — Event Management & Design */}
        <section className="grid w-full grid-cols-1 lg:grid-cols-2">
          <div className="group relative min-h-[340px] overflow-hidden bg-[#E5E0DC] sm:min-h-[420px] lg:min-h-[480px]">
            <img
              src={BRAND.eventBannerImage}
              alt={BRAND.eventBannerAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
          </div>
          <div className="flex flex-col items-center justify-center bg-[#5A4A40] px-8 py-14 text-center text-white sm:px-14 lg:px-20">
            <Reveal variant="up" className="max-w-[440px]">
              <h2 className="font-classic text-[32px] font-normal leading-tight text-white sm:text-[38px]">
                Event Management &amp; Design
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed text-white/85">
                Regardless of the complexity, your event is carefully planned,
                designed and set up with professionalism and specific attention to
                every detail — whether hosting a corporate or private event.
              </p>
              <button
                type="button"
                onClick={() => onOpenContact('Event Management & Design')}
                className="mt-7 inline-flex h-[42px] cursor-pointer items-center justify-center rounded-full bg-white px-8 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4A3D34] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F4F2F0]"
              >
                Event Enquiry
              </button>
            </Reveal>
          </div>
        </section>

        {/* 11. 3-Column Quote / Heritage Cards */}
        <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 md:py-20">
          <Reveal variant="up">
            <h2 className="text-center font-classic text-[32px] font-normal text-[#4A3D34] sm:text-[38px]">
              Our Craft &amp; Heritage
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HERITAGE_CARDS.map((card, idx) => (
              <Reveal key={card.title} variant="up" delay={idx * 80}>
                <button
                  type="button"
                  onClick={() => onOpenGallery(card.category)}
                  className="flex h-full w-full cursor-pointer flex-col justify-between bg-[#F4F2F0] p-8 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-[#ECE8E4] hover:shadow-[0_14px_30px_-20px_rgba(74,61,52,0.35)]"
                >
                  <p className="text-[19px] font-normal leading-snug text-[#4A3D34]">
                    {card.quote}
                  </p>
                  <div className="mt-10">
                    <div className="mb-5 h-px w-full bg-[#DDD7D2]" />
                    <p className="text-center text-[17px] font-normal text-[#4A3D34]">
                      {card.title}
                    </p>
                    <p className="mt-1 text-center text-[12px] text-[#838584]">
                      {card.meta}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          <Reveal variant="up" delay={120}>
            <div className="mt-11 flex justify-center">
              <button
                type="button"
                onClick={onOpenAbout}
                className="inline-flex h-[42px] cursor-pointer items-center justify-center rounded-full bg-[#5A4A40] px-9 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4A3D34] active:translate-y-0 active:scale-[0.985]"
              >
                Read Our Milestones
              </button>
            </div>
          </Reveal>
        </section>

        {/* 12. Long-Form Editorial Heritage Section (exact mirror of FTD blog/SEO block) */}
        <section className="mx-auto max-w-[1280px] border-t border-[#EFECE8] px-5 pb-20 pt-14 sm:px-8">
          <Reveal variant="up">
            <h2 className="font-classic text-[28px] font-normal text-[#4A3D34] sm:text-[32px]">
              Explore Nawal Flowers
            </h2>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#5A4A40]">
              {(
                [
                  ['flowers', 'Artistic Flowers'],
                  ['chocolates', 'Exquisite Chocolates'],
                  ['food', 'Sensual Food'],
                  ['homedecor', 'Home Decor'],
                  ['gifts', 'Gifts & Giveaways'],
                  ['events', 'Event Management & Design'],
                ] as [CategoryId, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onOpenGallery(id)}
                  className="cursor-pointer underline decoration-[#A4978F] underline-offset-4 transition-colors hover:text-[#9E8677]"
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-10 max-w-[1040px] space-y-8 text-[13.5px] leading-[1.78] text-[#595B5A]">
              <div>
                <h3 className="font-classic text-[26px] font-normal text-[#4A3D34] sm:text-[30px]">
                  Luxury Flowers Since 1989
                </h3>
                <p className="mt-2.5">{CATEGORIES.flowers.description}</p>
              </div>

              <div>
                <h3 className="font-classic text-[24px] font-normal text-[#4A3D34]">
                  Exquisite Chocolates &amp; Truffles
                </h3>
                <p className="mt-2">{CATEGORIES.chocolates.description}</p>
              </div>

              <div>
                <h3 className="font-classic text-[24px] font-normal text-[#4A3D34]">
                  Sensual Food on the 1st Floor
                </h3>
                <p className="mt-2">{CATEGORIES.food.description}</p>
              </div>

              <div>
                <h3 className="font-classic text-[24px] font-normal text-[#4A3D34]">
                  Home Decor &amp; Table Accessories
                </h3>
                <p className="mt-2">{CATEGORIES.homedecor.description}</p>
              </div>

              <div>
                <h3 className="font-classic text-[24px] font-normal text-[#4A3D34]">
                  Gifts, Giveaways &amp; Event Design
                </h3>
                <p className="mt-2">
                  {CATEGORIES.gifts.description} {CATEGORIES.events.description}
                </p>
              </div>

              <div>
                <h3 className="font-classic text-[24px] font-normal text-[#4A3D34]">
                  Milestones (1989 – 2015)
                </h3>
                <ul className="mt-2 space-y-1">
                  {MILESTONES.map((m) => (
                    <li key={m.year}>{m.detail}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* 13. Dark Solid Multi-Column Footer — exact mirror of FTD dark footer */}
      <footer className="bg-[#5A4A40] text-white">
        <div className="mx-auto max-w-[1280px] px-5 pt-12 pb-24 sm:px-8 sm:pt-14 sm:pb-10">
          <div className="mb-8 flex justify-center md:mb-12">
            <img
              src={BRAND.logo}
              alt="Nawal Flowers Since 1989"
              className="h-[50px] w-auto object-contain brightness-0 invert sm:h-[54px]"
            />
          </div>

          <div className="grid grid-cols-1 gap-0 border-t border-white/15 md:grid-cols-4 md:gap-10 md:border-t-0">
            <FooterAccordion
              title="Collections"
              theme="dark"
              headingClassName="text-[12.5px] font-semibold md:text-[12px]"
            >
              <ul className="space-y-2.5 text-[12.5px] text-white/80 md:mt-4 md:text-[12px]">
                {(
                  [
                    ['flowers', 'Artistic Flowers'],
                    ['chocolates', 'Exquisite Chocolates'],
                    ['food', 'Sensual Food'],
                    ['homedecor', 'Home Decor'],
                    ['gifts', 'Gifts & Giveaways'],
                    ['events', 'Event Management & Design'],
                  ] as [CategoryId, string][]
                ).map(([id, label]) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => onOpenGallery(id)}
                      className="cursor-pointer transition-colors hover:text-white"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </FooterAccordion>

            <FooterAccordion
              title="About"
              theme="dark"
              headingClassName="text-[12.5px] font-semibold md:text-[12px]"
            >
              <ul className="space-y-2.5 text-[12.5px] text-white/80 md:mt-4 md:text-[12px]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenAbout}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Our Story
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenAbout}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Milestones (1989–2015)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGallery('all')}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Full Archive
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenContact()}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </FooterAccordion>

            <FooterAccordion
              title="Visit Us"
              theme="dark"
              headingClassName="text-[12.5px] font-semibold md:text-[12px]"
            >
              <address className="space-y-2 text-[12.5px] not-italic leading-relaxed text-white/80 md:mt-4 md:text-[12px]">
                <p className="flex gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white" />
                  <span>
                    {BRAND.contact.poBox}
                    <br />
                    {BRAND.contact.cityCountry}
                    <br />
                    {BRAND.contact.addressLine1}
                    <br />
                    {BRAND.contact.addressLine2}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-white" />
                  <a href={BRAND.contact.telHref} className="hover:text-white">
                    {BRAND.contact.tel}
                  </a>
                </p>
                <p className="pl-5 text-white/70">Fax: {BRAND.contact.fax}</p>
              </address>
            </FooterAccordion>

            <div className="pt-7 md:pt-0">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white">
                Send an Enquiry
              </h3>
              <form onSubmit={handleFooterSubmit} className="mt-3 flex">
                <input
                  type="email"
                  value={footerEmail}
                  onChange={(e) => setFooterEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Enter your email to send an enquiry"
                  className="h-10 min-w-0 flex-1 bg-white px-3 text-[12px] text-[#4A3D34] placeholder:text-[#838584] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-10 shrink-0 cursor-pointer bg-[#A4978F] px-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#9E8677]"
                >
                  Enquire
                </button>
              </form>
              <div className="mt-5 space-y-1.5 text-[12px] text-white/80">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white">
                  Direct Email
                </p>
                <a
                  href={BRAND.contact.emailHref}
                  className="inline-flex items-center gap-1.5 break-all hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  {BRAND.contact.email}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/15 pt-6 text-center text-[11px] text-white/75 md:mt-14">
            {BRAND.copyright}
          </div>
        </div>
      </footer>
    </div>
  );
}
