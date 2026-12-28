import React, { useEffect, useRef, useState } from 'react';
import {
  Menu,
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

interface OptionThreeHomeProps {
  totalEnquiryCount: number;
  onSelectItem: (item: ProductItem) => void;
  onOpenGallery: (cat: CategoryId | 'all') => void;
  onOpenEnquiry: () => void;
  onOpenContact: (subject?: string, emailPrefill?: string) => void;
  onOpenAbout: () => void;
}

const NAV_LINKS: { label: string; action: 'about' | 'contact' | 'all' | CategoryId }[] = [
  { label: 'Artistic Flowers', action: 'flowers' },
  { label: 'Chocolates', action: 'chocolates' },
  { label: 'Sensual Food', action: 'food' },
  { label: 'Home Decor', action: 'homedecor' },
  { label: 'Gifts', action: 'gifts' },
  { label: 'Events', action: 'events' },
  { label: 'About Us', action: 'about' },
  { label: 'Gallery', action: 'all' },
  { label: 'Contact', action: 'contact' },
];

const FEATURED_FLOWERS: ProductItem[] = [
  FLOWER_ITEMS[0], // Lavender Rose & Hydrangea
  FLOWER_ITEMS[1], // Coral Rose Sculpture
  FLOWER_ITEMS[2], // Blush & Violet Hydrangea
  FLOWER_ITEMS[5], // Sculptural Vessel Bloom
];

const COLLECTION_TILES: { id: CategoryId; label: string; image: string }[] = [
  { id: 'flowers', label: 'Artistic Flowers', image: '/assets/nawal/flower_15.jpg' },
  { id: 'chocolates', label: 'Exquisite Chocolates', image: '/assets/nawal/chocolate_01.jpg' },
  { id: 'gifts', label: 'Gifts & Giveaways', image: '/assets/nawal/flower_10.jpg' },
  { id: 'homedecor', label: 'Home Decor', image: '/assets/nawal/decor_01.jpg' },
];

const FEATURED_CHOCOLATES_DECOR: { item: ProductItem; availability: string }[] = [
  { item: CHOCOLATE_ITEMS[3], availability: 'EXQUISITE CHOCOLATES' },
  { item: CHOCOLATE_ITEMS[2], availability: 'CLASSIC COLLECTION' },
  { item: DECOR_ITEMS[1], availability: 'SOURCED WORLDWIDE' },
  { item: DECOR_ITEMS[3], availability: 'HOME DECOR' },
];

const PHILOSOPHY_CARDS: {
  quote: string;
  title: string;
  subtitle: string;
  action: 'about' | CategoryId;
}[] = [
  {
    quote:
      '“Creative innovation and continuous development, combined with our tradition and know-how are the key to our success.”',
    title: 'Nawal Al Sabbagh',
    subtitle: 'Founder · Since 1989',
    action: 'about',
  },
  {
    quote:
      '“A tranquil place on the 1st floor with exclusive tea creations by Dammann Frères Paris and Venetian artisan coffee beans.”',
    title: 'Sensual Food',
    subtitle: '1st Floor Lounge',
    action: 'food',
  },
  {
    quote:
      '“A holistic approach including all dimensions and all senses — carefully planned and styled for corporate and private events.”',
    title: 'Event Management',
    subtitle: 'Design & Aesthetics',
    action: 'events',
  },
];

export function OptionThreeHome({
  totalEnquiryCount,
  onSelectItem,
  onOpenGallery,
  onOpenEnquiry,
  onOpenContact,
  onOpenAbout,
}: OptionThreeHomeProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [footerEmail, setFooterEmail] = useState('');
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const lastScrollYRef = useRef(0);

  const heroSectionRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLImageElement>(null);
  const midBannerRef = useRef<HTMLElement>(null);
  const midBgRef = useRef<HTMLImageElement>(null);
  const chocBannerRef = useRef<HTMLElement>(null);
  const chocBgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const applyParallax = (
      section: HTMLElement | null,
      img: HTMLImageElement | null,
      range = 20
    ) => {
      if (prefersReduced || !section || !img) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = (rect.top + rect.height / 2 - vh / 2) / (vh + rect.height);
      const offset = Math.max(-range, Math.min(range, progress * -(range * 1.6)));
      img.style.transform = `translate3d(0, ${offset}px, 0) scale(1.04)`;
    };

    lastScrollYRef.current = Math.max(0, window.scrollY);

    const updateOnScroll = () => {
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

      applyParallax(heroSectionRef.current, heroBgRef.current, 12);
      applyParallax(midBannerRef.current, midBgRef.current, 14);
      applyParallax(chocBannerRef.current, chocBgRef.current, 14);
    };

    const onScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNavAction = (action: 'about' | 'contact' | 'all' | CategoryId) => {
    setMobileMenuOpen(false);
    if (action === 'about') {
      onOpenAbout();
      return;
    }
    if (action === 'contact') {
      onOpenContact();
      return;
    }
    onOpenGallery(action);
  };

  const handleFooterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenContact('', footerEmail.trim());
    setFooterEmail('');
  };

  return (
    <div className="option-proflowers min-h-screen overflow-x-clip bg-white text-[#595B5A]">
      {/* 1. Slim Top Promo Line — exact match to reference */}
      <div className="border-b border-[#EFECE8] bg-[#F4F2F0]">
        <div className="mx-auto flex min-h-[30px] max-w-[1440px] items-center justify-center px-3 py-1">
          <button
            type="button"
            onClick={() => onOpenContact()}
            className="max-w-full cursor-pointer truncate text-[11px] font-semibold tracking-[0.01em] text-[#4A3D34] underline decoration-[#4A3D34] underline-offset-[2px] transition-opacity duration-200 hover:opacity-75"
          >
            Nawal Flowers — Hand-Crafted Arrangements in Bahrain Since 1989
          </button>
        </div>
      </div>

      {/* 2. Two-Row Clean White Header — centered original Nawal logo + bold compact right utilities */}
      <header
        className={`sticky top-0 z-40 border-b bg-white transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none will-change-transform focus-within:pointer-events-auto focus-within:translate-y-0 ${
          headerHidden
            ? 'pointer-events-none -translate-y-full border-transparent shadow-none'
            : headerScrolled
            ? 'translate-y-0 border-[#DDD7D2] shadow-[0_4px_18px_-14px_rgba(74,61,52,0.22)]'
            : 'translate-y-0 border-[#EFECE8]'
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          {/* Upper Row */}
          <div className="grid h-[58px] grid-cols-3 items-center sm:h-[64px]">
            <div className="flex items-center justify-start">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#4A3D34] lg:hidden"
              >
                <Menu className="h-5 w-5 stroke-[1.75]" />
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
                className="flex items-center justify-center transition-opacity duration-200 hover:opacity-80"
              >
                <img
                  src={BRAND.logo}
                  alt="Nawal Flowers Since 1989"
                  className="h-[42px] w-auto object-contain sm:h-[48px]"
                />
              </a>
            </div>

            <div className="flex items-center justify-end gap-3.5 sm:gap-5">
              <button
                type="button"
                onClick={() => onOpenGallery('all')}
                className="hidden cursor-pointer items-center gap-1 whitespace-nowrap text-[11.5px] font-semibold text-[#4A3D34] transition-colors duration-200 hover:text-[#9E8677] sm:inline-flex"
              >
                <Search className="h-3.5 w-3.5 stroke-[2]" />
                <span>Search</span>
              </button>
              <button
                type="button"
                onClick={onOpenAbout}
                className="hidden cursor-pointer whitespace-nowrap text-[11.5px] font-semibold text-[#4A3D34] transition-colors duration-200 hover:text-[#9E8677] md:inline-block"
              >
                Our Story
              </button>
              <button
                type="button"
                onClick={() => onOpenContact()}
                className="hidden cursor-pointer whitespace-nowrap text-[11.5px] font-semibold text-[#4A3D34] transition-colors duration-200 hover:text-[#9E8677] sm:inline-block"
              >
                Help
              </button>
              <button
                type="button"
                onClick={onOpenEnquiry}
                aria-label={`Open enquiry bag (${totalEnquiryCount} items)`}
                className="relative flex h-9 w-9 cursor-pointer items-center justify-center text-[#4A3D34] transition-transform duration-200 hover:scale-105 active:scale-95"
              >
                <ShoppingBag className="h-[18px] w-[18px] stroke-[1.8]" />
                {totalEnquiryCount > 0 && (
                  <span className="absolute top-1 right-0.5 flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-[#4A3D34] px-1 text-[9px] font-bold tabular-nums text-white">
                    {totalEnquiryCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Lower Centered Navigation Row */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-center gap-7 pb-3 pt-0.5 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleNavAction(link.action)}
                className="nawal-nav-link cursor-pointer whitespace-nowrap pb-0.5 text-[12.5px] font-normal text-[#4A3D34] transition-colors duration-300 hover:text-[#5A4A40]"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="animate-backdrop-in fixed inset-0 z-50 bg-[#2F2621]/45 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="animate-drawer-left flex h-full w-[82%] max-w-[320px] flex-col bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#EFECE8] pb-4">
              <img src={BRAND.logo} alt="Nawal Flowers" className="h-10 w-auto" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#4A3D34]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-5 flex flex-col divide-y divide-[#F4F2F0]">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavAction(link.action)}
                  className="font-proflowers cursor-pointer py-3.5 text-left text-[19px] font-normal italic text-[#4A3D34] transition-colors hover:text-[#9E8677]"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* 3. Full-Width Soft Tinted Sub-Strip */}
      <div className="bg-[#EAE5E0]">
        <div className="mx-auto flex h-[34px] max-w-[1440px] items-center justify-center px-4">
          <button
            type="button"
            onClick={() => onOpenContact()}
            className="cursor-pointer truncate whitespace-nowrap text-[11.5px] font-semibold tracking-[0.01em] text-[#4A3D34] transition-opacity duration-200 hover:opacity-75"
          >
            {BRAND.contact.addressLine1}, {BRAND.contact.addressLine2} · {BRAND.contact.cityCountry} · Tel: {BRAND.contact.tel}
          </button>
        </div>
      </div>

      <main>
        {/* 4. Hero Full-Bleed Banner — exact flat rounded left card, bright photo behind */}
        <section
          ref={heroSectionRef}
          className="relative flex min-h-[380px] w-full items-center overflow-hidden bg-[#EAE5E0] sm:min-h-[420px] lg:min-h-[450px]"
        >
          <div className="hero-ken-burns absolute inset-0">
            <img
              ref={heroBgRef}
              src="/assets/nawal/parallax_home_banner.jpg"
              alt="Nawal Flowers soft pink ranunculus and sweet pea bouquet"
              referrerPolicy="no-referrer"
              className="h-full w-full scale-[1.04] object-cover object-[78%_center] will-change-transform md:object-right"
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8">
            <div className="animate-hero-copy w-full max-w-[590px] rounded-[10px] bg-[#F4F2F0] px-6 py-8 sm:px-11 sm:py-14 lg:w-[46%] lg:min-w-[460px]">
              <h1 className="font-proflowers text-[30px] font-light italic leading-[1.15] tracking-[-0.015em] text-[#4A3D34] sm:text-[40px]">
                Welcome to Nawal Flowers
              </h1>
              <p className="mt-2.5 max-w-[440px] text-[13.5px] font-normal leading-[1.55] text-[#595B5A]">
                Founded and managed by Nawal Al Sabbagh with a deeply-rooted passion for
                flowers and chocolates.
              </p>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onOpenGallery('flowers')}
                  className="inline-flex h-[38px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#4A3D34] px-6 text-[10.5px] font-bold uppercase tracking-[0.06em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#5A4A40] active:translate-y-0 active:scale-[0.98]"
                >
                  Shop Flowers
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 5. 4-Column Rounded Square Product Grid — artistic flowers */}
        <section className="mx-auto max-w-[1220px] px-4 py-14 sm:px-6 md:py-16 lg:px-8">
          <Reveal variant="up">
            <h2 className="font-proflowers text-center text-[32px] font-light italic leading-[1.2] tracking-[-0.015em] text-[#4A3D34] sm:text-[38px]">
              Artistic Flowers
            </h2>
          </Reveal>

          <div className="mt-9">
            <MobileRail
              label="Artistic Flowers"
              variant="solid"
              arrowsVisibilityClass="sm:hidden"
              trackClassName="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-9 sm:overflow-visible sm:pb-0 lg:grid-cols-4"
            >
              {FEATURED_FLOWERS.map((item, idx) => (
                <Reveal
                  key={item.id}
                  variant="up"
                  delay={idx * 70}
                  className="w-[72vw] max-w-[272px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                >
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="group flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A3D34]"
                  >
                    <div className="aspect-square w-full overflow-hidden rounded-[10px] bg-[#F4F2F0]">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="mt-3 flex flex-1 flex-col">
                      <span className="text-[14px] font-normal leading-[1.35] text-[#4A3D34] underline decoration-transparent underline-offset-[3px] transition-colors duration-200 group-hover:decoration-[#A4978F]">
                        {item.title}
                      </span>
                      <span className="mt-0.5 text-[13px] font-normal text-[#838584]">
                        {item.subtitle}
                      </span>
                      <span className="mt-1 text-[10.5px] font-bold uppercase tracking-[0.03em] text-[#4A3D34]">
                        Hand-Crafted Since 1989
                      </span>
                    </div>
                  </button>
                </Reveal>
              ))}
            </MobileRail>
          </div>

          <Reveal variant="fade" delay={120}>
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => onOpenGallery('flowers')}
                className="inline-flex h-[40px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#4A3D34] px-7 text-[10.5px] font-bold uppercase tracking-[0.06em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#5A4A40] active:translate-y-0 active:scale-[0.98]"
              >
                Shop Artistic Flowers
              </button>
            </div>
          </Reveal>
        </section>

        {/* 6. Mid Full-Bleed Banner — exact flat rounded left card */}
        <section
          ref={midBannerRef}
          className="relative flex min-h-[380px] w-full items-center overflow-hidden bg-[#EAE5E0] sm:min-h-[420px] lg:min-h-[450px]"
        >
          <img
            ref={midBgRef}
            src="/assets/nawal/slide02.jpg"
            alt="Blush and ivory roses wrapped in delicate lace by Nawal Flowers"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full scale-[1.04] object-cover object-center will-change-transform"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8">
            <Reveal variant="up">
              <div className="w-full max-w-[590px] rounded-[10px] bg-[#F4F2F0] px-6 py-8 sm:px-11 sm:py-14 lg:w-[46%] lg:min-w-[460px]">
                <h2 className="font-proflowers text-[30px] font-light italic leading-[1.15] tracking-[-0.015em] text-[#4A3D34] sm:text-[40px]">
                  Luxury Blooms Since 1989
                </h2>
                <p className="mt-2.5 max-w-[440px] text-[13.5px] leading-[1.55] text-[#595B5A]">
                  Each and every flower arrangement is hand-crafted and individually styled
                  while introducing fresh ideas and new design.
                </p>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onOpenGallery('all')}
                    className="inline-flex h-[38px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#4A3D34] px-6 text-[10.5px] font-bold uppercase tracking-[0.06em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#5A4A40] active:translate-y-0 active:scale-[0.98]"
                  >
                    View Collections
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 7. 4-Column Rounded Category Cards — explore our collections */}
        <section className="mx-auto max-w-[1220px] px-4 py-14 sm:px-6 md:py-16 lg:px-8">
          <Reveal variant="up">
            <h2 className="font-proflowers text-center text-[32px] font-light italic leading-[1.2] tracking-[-0.015em] text-[#4A3D34] sm:text-[38px]">
              Explore Our Collections
            </h2>
          </Reveal>

          <div className="mt-9">
            <MobileRail
              label="Explore Our Collections"
              variant="solid"
              arrowsVisibilityClass="sm:hidden"
              trackClassName="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-4"
            >
              {COLLECTION_TILES.map((tile, idx) => (
                <Reveal
                  key={tile.id}
                  variant="up"
                  delay={idx * 70}
                  className="w-[72vw] max-w-[272px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                >
                  <button
                    type="button"
                    onClick={() => onOpenGallery(tile.id)}
                    className="group flex w-full cursor-pointer flex-col overflow-hidden rounded-[10px] bg-[#F4F2F0] text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_12px_26px_-18px_rgba(74,61,52,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A3D34]"
                  >
                    <div className="aspect-square w-full overflow-hidden bg-[#EAE5E0]">
                      <img
                        src={tile.image}
                        alt={tile.label}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="px-3 py-4">
                      <span className="text-[13.5px] font-normal text-[#4A3D34] transition-colors duration-200 group-hover:text-[#9E8677]">
                        {tile.label}
                      </span>
                    </div>
                  </button>
                </Reveal>
              ))}
            </MobileRail>
          </div>
        </section>

        {/* 8. 50/50 Full-Width Split Banner — event management & design */}
        <section className="grid w-full grid-cols-1 items-stretch bg-[#F4F2F0] lg:grid-cols-2">
          <div className="group relative min-h-[320px] w-full overflow-hidden bg-[#EAE5E0] sm:min-h-[390px] lg:min-h-[430px]">
            <img
              src="/src/assets/images/nawal_candelabra_hd_1798462468826.jpg"
              alt="Ivory candelabra floral centerpiece by Nawal Flowers"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-[center_42%] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
          </div>

          <div className="flex flex-col items-center justify-center px-6 py-12 text-center sm:px-12 lg:px-16">
            <Reveal variant="up">
              <h2 className="font-proflowers text-[34px] font-light italic leading-[1.15] tracking-[-0.015em] text-[#4A3D34] sm:text-[40px]">
                Event Management &amp; Design
              </h2>
              <p className="mx-auto mt-2.5 max-w-[420px] text-[13.5px] leading-[1.55] text-[#595B5A]">
                A holistic approach including all dimensions and all senses for corporate
                and private events.
              </p>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onOpenContact('Event Management & Design')}
                  className="inline-flex h-[38px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#4A3D34] px-7 text-[10.5px] font-bold uppercase tracking-[0.06em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#5A4A40] active:translate-y-0 active:scale-[0.98]"
                >
                  Enquire Events
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 9. Second 4-Column Rounded Square Grid — chocolates & home decor */}
        <section className="mx-auto max-w-[1220px] px-4 py-14 sm:px-6 md:py-16 lg:px-8">
          <Reveal variant="up">
            <h2 className="font-proflowers text-center text-[32px] font-light italic leading-[1.2] tracking-[-0.015em] text-[#4A3D34] sm:text-[38px]">
              Chocolates &amp; Home Decor
            </h2>
          </Reveal>

          <div className="mt-9">
            <MobileRail
              label="Chocolates and Home Decor"
              variant="solid"
              arrowsVisibilityClass="sm:hidden"
              trackClassName="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-9 sm:overflow-visible sm:pb-0 lg:grid-cols-4"
            >
              {FEATURED_CHOCOLATES_DECOR.map(({ item, availability }, idx) => (
                <Reveal
                  key={item.id}
                  variant="up"
                  delay={idx * 70}
                  className="w-[72vw] max-w-[272px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                >
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="group flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A3D34]"
                  >
                    <div className="aspect-square w-full overflow-hidden rounded-[10px] bg-[#F4F2F0]">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="mt-3 flex flex-1 flex-col">
                      <span className="text-[14px] font-normal leading-[1.35] text-[#4A3D34] underline decoration-transparent underline-offset-[3px] transition-colors duration-200 group-hover:decoration-[#A4978F]">
                        {item.title}
                      </span>
                      <span className="mt-0.5 text-[13px] font-normal text-[#838584]">
                        {item.subtitle}
                      </span>
                      <span className="mt-1 text-[10.5px] font-bold uppercase tracking-[0.03em] text-[#4A3D34]">
                        {availability}
                      </span>
                    </div>
                  </button>
                </Reveal>
              ))}
            </MobileRail>
          </div>

          <Reveal variant="fade" delay={120}>
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => onOpenGallery('all')}
                className="inline-flex h-[40px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#4A3D34] px-7 text-[10.5px] font-bold uppercase tracking-[0.06em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#5A4A40] active:translate-y-0 active:scale-[0.98]"
              >
                View Full Archive
              </button>
            </div>
          </Reveal>
        </section>

        {/* 10. Lower Full-Bleed Banner — exquisite chocolates */}
        <section
          ref={chocBannerRef}
          className="relative flex min-h-[380px] w-full items-center overflow-hidden bg-[#EAE5E0] sm:min-h-[420px] lg:min-h-[450px]"
        >
          <img
            ref={chocBgRef}
            src={BRAND.storyFeatureImage}
            alt={BRAND.storyFeatureAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full scale-[1.04] object-cover object-[68%_center] will-change-transform md:object-[78%_center]"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8">
            <Reveal variant="up">
              <div className="w-full max-w-[590px] rounded-[10px] bg-[#F4F2F0] px-6 py-8 sm:px-11 sm:py-14 lg:w-[46%] lg:min-w-[460px]">
                <h2 className="font-proflowers text-[30px] font-light italic leading-[1.15] tracking-[-0.015em] text-[#4A3D34] sm:text-[40px]">
                  Exquisite Chocolates
                </h2>
                <p className="mt-2.5 max-w-[440px] text-[13.5px] leading-[1.55] text-[#595B5A]">
                  More nuanced chocolate truffles: loved, melted, formed and finished in
                  France — for chocoholics only!
                </p>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onOpenGallery('chocolates')}
                    className="inline-flex h-[38px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#4A3D34] px-6 text-[10.5px] font-bold uppercase tracking-[0.06em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#5A4A40] active:translate-y-0 active:scale-[0.98]"
                  >
                    Shop Chocolates
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 11. 3-Column Rounded Tall Quote Cards (narrower centered width matching reference) */}
        <section className="mx-auto max-w-[1060px] px-4 py-14 sm:px-6 md:py-16">
          <Reveal variant="up">
            <h2 className="font-proflowers text-center text-[32px] font-light italic leading-[1.2] tracking-[-0.015em] text-[#4A3D34] sm:text-[38px]">
              Our Philosophy &amp; Craft
            </h2>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            {PHILOSOPHY_CARDS.map((card, idx) => (
              <Reveal key={card.title} variant="up" delay={idx * 85}>
                <button
                  type="button"
                  onClick={() =>
                    card.action === 'about' ? onOpenAbout() : onOpenGallery(card.action)
                  }
                  className="group flex h-full min-h-[340px] w-full cursor-pointer flex-col justify-between rounded-[10px] bg-[#F4F2F0] px-7 py-9 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_12px_26px_-18px_rgba(74,61,52,0.28)] sm:px-8 sm:py-10"
                >
                  <p className="text-[21px] font-normal leading-[1.32] tracking-[-0.015em] text-[#4A3D34] sm:text-[23px]">
                    {card.quote}
                  </p>

                  <div className="mt-10 text-center">
                    <div className="mx-auto mb-5 h-px w-[68%] bg-[#CFC7C0] transition-colors duration-300 group-hover:bg-[#A4978F]" />
                    <p className="text-[20px] font-normal leading-tight text-[#4A3D34]">
                      {card.title}
                    </p>
                    <p className="mt-1 text-[11.5px] font-normal text-[#838584]">
                      {card.subtitle}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          <Reveal variant="fade" delay={120}>
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={onOpenAbout}
                className="inline-flex h-[40px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#4A3D34] px-7 text-[10.5px] font-bold uppercase tracking-[0.06em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#5A4A40] active:translate-y-0 active:scale-[0.98]"
              >
                Read Our Story
              </button>
            </div>
          </Reveal>
        </section>

        {/* 12. Milestones Link Strip + Light-Sans Long-Form Heritage Block */}
        <section className="mx-auto max-w-[1220px] px-4 pb-16 pt-2 sm:px-6 md:pb-20 lg:px-8">
          <Reveal variant="up">
            <h2 className="font-proflowers text-[30px] font-light italic leading-[1.2] tracking-[-0.015em] text-[#4A3D34] sm:text-[34px]">
              Heritage Milestones Since 1989
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2.5 sm:gap-x-7 sm:gap-y-2">
              {MILESTONES.map((m) => (
                <button
                  key={m.year}
                  type="button"
                  onClick={onOpenAbout}
                  className="cursor-pointer text-left text-[11.5px] font-bold uppercase tracking-[0.03em] text-[#4A3D34] underline decoration-[#4A3D34] underline-offset-[3px] transition-colors duration-200 hover:text-[#9E8677] hover:decoration-[#9E8677] sm:whitespace-nowrap"
                >
                  {m.year} · {m.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenAbout}
              className="mt-3.5 inline-block cursor-pointer text-[11.5px] font-bold uppercase tracking-[0.03em] text-[#4A3D34] underline decoration-[#4A3D34] underline-offset-[3px] transition-colors duration-200 hover:text-[#9E8677]"
            >
              View Full Timeline
            </button>
          </Reveal>

          {/* Exact Proflowers airy light-weight sans long-form reading headings */}
          <div className="mt-10 space-y-6">
            <Reveal variant="up">
              <div>
                <h3 className="font-sans text-[30px] font-light leading-[1.2] tracking-[-0.02em] text-[#4A3D34] sm:text-[36px]">
                  Nawal Flowers — Since 1989
                </h3>
                <p className="mt-2 text-[13px] leading-[1.68] text-[#595B5A]">
                  Founded and managed by {BRAND.founder} with a deeply-rooted passion for
                  flowers and chocolates in {BRAND.contact.cityCountry}. Our products are
                  created with great attention to detail. “{BRAND.founderQuote}”
                </p>
              </div>
            </Reveal>

            <Reveal variant="up" delay={40}>
              <div>
                <h3 className="font-sans text-[28px] font-light leading-[1.22] tracking-[-0.02em] text-[#4A3D34] sm:text-[33px]">
                  Artistic Flowers
                </h3>
                <p className="mt-2 text-[13px] leading-[1.68] text-[#595B5A]">
                  {CATEGORIES.flowers.description}{' '}
                  <button
                    type="button"
                    onClick={() => onOpenGallery('flowers')}
                    className="cursor-pointer underline decoration-[#A4978F] underline-offset-[3px] transition-colors hover:text-[#4A3D34]"
                  >
                    Explore all 20 arrangements
                  </button>{' '}
                  in our original archive.
                </p>
              </div>
            </Reveal>

            <Reveal variant="up" delay={70}>
              <div>
                <h3 className="font-sans text-[28px] font-light leading-[1.22] tracking-[-0.02em] text-[#4A3D34] sm:text-[33px]">
                  Exquisite Chocolates
                </h3>
                <p className="mt-2 text-[13px] leading-[1.68] text-[#595B5A]">
                  {CATEGORIES.chocolates.description}
                </p>
              </div>
            </Reveal>

            <Reveal variant="up" delay={100}>
              <div>
                <h3 className="font-sans text-[28px] font-light leading-[1.22] tracking-[-0.02em] text-[#4A3D34] sm:text-[33px]">
                  Sensual Food
                </h3>
                <p className="mt-2 text-[13px] leading-[1.68] text-[#595B5A]">
                  {CATEGORIES.food.description}
                </p>
              </div>
            </Reveal>

            <Reveal variant="up" delay={120}>
              <div>
                <h3 className="font-sans text-[28px] font-light leading-[1.22] tracking-[-0.02em] text-[#4A3D34] sm:text-[33px]">
                  Home Decor
                </h3>
                <p className="mt-2 text-[13px] leading-[1.68] text-[#595B5A]">
                  {CATEGORIES.homedecor.description}{' '}
                  <button
                    type="button"
                    onClick={() => onOpenGallery('homedecor')}
                    className="cursor-pointer underline decoration-[#A4978F] underline-offset-[3px] transition-colors hover:text-[#4A3D34]"
                  >
                    Browse Home Decor
                  </button>
                  .
                </p>
              </div>
            </Reveal>

            <Reveal variant="up" delay={140}>
              <div>
                <h3 className="font-sans text-[28px] font-light leading-[1.22] tracking-[-0.02em] text-[#4A3D34] sm:text-[33px]">
                  Gifts &amp; Giveaways
                </h3>
                <p className="mt-2 text-[13px] leading-[1.68] text-[#595B5A]">
                  {CATEGORIES.gifts.tagline} {CATEGORIES.gifts.description}
                </p>
              </div>
            </Reveal>

            <Reveal variant="up" delay={160}>
              <div>
                <h3 className="font-sans text-[28px] font-light leading-[1.22] tracking-[-0.02em] text-[#4A3D34] sm:text-[33px]">
                  Event Management &amp; Design
                </h3>
                <p className="mt-2 text-[13px] leading-[1.68] text-[#595B5A]">
                  {CATEGORIES.events.tagline} {CATEGORIES.events.description}{' '}
                  <button
                    type="button"
                    onClick={() => onOpenContact('Event Management & Design')}
                    className="cursor-pointer underline decoration-[#A4978F] underline-offset-[3px] transition-colors hover:text-[#4A3D34]"
                  >
                    Enquire about an event
                  </button>
                  .
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* 13. Clean Light Footer on Nawal's Original #EEEEEE Surface */}
      <footer className="bg-[#EEEEEE] text-[#595B5A]">
        <div className="mx-auto max-w-[1220px] px-5 pb-24 pt-10 sm:px-6 sm:pb-8 lg:px-8">
          <div className="mb-6 md:mb-7">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Nawal Flowers — Since 1989"
              className="inline-block"
            >
              <img
                src={BRAND.logo}
                alt="Nawal Flowers Since 1989"
                className="h-[44px] w-auto object-contain"
              />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-0 border-t border-[#D8D1CB] md:grid-cols-4 md:gap-8 md:border-t-0 lg:grid-cols-12">
            {/* Col 1 */}
            <FooterAccordion
              title="Shop Now"
              headingClassName="font-sans text-[12.5px] font-semibold"
              className="lg:col-span-2"
            >
              <ul className="space-y-2 text-[12.5px] md:mt-3 md:space-y-1.5 md:text-[12px]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGallery('flowers')}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34] hover:underline"
                  >
                    Artistic Flowers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGallery('chocolates')}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34] hover:underline"
                  >
                    Exquisite Chocolates
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGallery('food')}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34] hover:underline"
                  >
                    Sensual Food
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGallery('homedecor')}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34] hover:underline"
                  >
                    Home Decor
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGallery('gifts')}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34] hover:underline"
                  >
                    Gifts &amp; Giveaways
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGallery('events')}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34] hover:underline"
                  >
                    Event Design
                  </button>
                </li>
              </ul>
            </FooterAccordion>

            {/* Col 2 */}
            <FooterAccordion
              title="Company"
              headingClassName="font-sans text-[12.5px] font-semibold"
              className="lg:col-span-2"
            >
              <ul className="space-y-2 text-[12.5px] md:mt-3 md:space-y-1.5 md:text-[12px]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenAbout}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34] hover:underline"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenAbout}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34] hover:underline"
                  >
                    Milestones (1989–2015)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGallery('all')}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34] hover:underline"
                  >
                    Full Archive
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenContact()}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34] hover:underline"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </FooterAccordion>

            {/* Col 3 */}
            <FooterAccordion
              title="Visit Us"
              headingClassName="font-sans text-[12.5px] font-semibold"
              className="lg:col-span-3"
            >
              <address className="space-y-1 text-[12.5px] not-italic leading-relaxed md:mt-3 md:text-[12px]">
                <p>{BRAND.contact.poBox}</p>
                <p>{BRAND.contact.cityCountry}</p>
                <p>{BRAND.contact.addressLine1}</p>
                <p>{BRAND.contact.addressLine2}</p>
              </address>
            </FooterAccordion>

            {/* Col 4 — Joined White Input + Solid Dark Button */}
            <div className="pt-7 md:col-span-4 md:pt-0 lg:col-span-5">
              <h3 className="font-sans text-[12.5px] font-semibold text-[#4A3D34]">
                Send an Enquiry
              </h3>
              <form
                onSubmit={handleFooterSubmit}
                className="mt-3 flex w-full max-w-[380px] items-stretch"
              >
                <input
                  type="email"
                  value={footerEmail}
                  onChange={(e) => setFooterEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Your email address"
                  className="h-[38px] min-w-0 flex-1 rounded-l-[4px] border border-r-0 border-[#CFC7C0] bg-white px-3 text-[12.5px] text-[#4A3D34] placeholder:text-[#838584] focus:border-[#4A3D34] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-r-[4px] bg-[#4A3D34] px-5 text-[11.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#5A4A40]"
                >
                  Enquire
                </button>
              </form>

              <div className="mt-5 space-y-1 text-[12px]">
                <p className="font-semibold text-[#4A3D34]">Contact</p>
                <p>
                  Tel:{' '}
                  <a
                    href={BRAND.contact.telHref}
                    className="tabular-nums text-[#4A3D34] hover:underline"
                  >
                    {BRAND.contact.tel}
                  </a>
                </p>
                <p className="tabular-nums">Fax: {BRAND.contact.fax}</p>
                <p>
                  <a
                    href={BRAND.contact.emailHref}
                    className="text-[#9E8677] transition-colors hover:text-[#4A3D34] hover:underline"
                  >
                    {BRAND.contact.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[#D8D1CB] pt-5 text-center text-[10.5px] text-[#838584] md:mt-14 md:border-t-0 md:pt-4">
            <span>{BRAND.copyright}</span>
            <a href={BRAND.contact.telHref} className="tabular-nums hover:text-[#4A3D34]">
              {BRAND.contact.tel}
            </a>
            <a href={BRAND.contact.emailHref} className="hover:text-[#4A3D34]">
              {BRAND.contact.email}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
