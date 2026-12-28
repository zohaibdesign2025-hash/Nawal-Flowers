import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Flower2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { FooterAccordion } from './FooterAccordion';
import { MobileRail } from './MobileRail';
import { Reveal } from './Reveal';
import {
  ALL_ITEMS,
  BRAND,
  CATEGORIES,
  CHOCOLATE_ITEMS,
  DECOR_ITEMS,
  FLOWER_ITEMS,
  FOOD_ITEMS,
  MILESTONES,
  QUOTE_SLIDES,
  type CategoryId,
  type ProductItem,
} from '../data/nawalContent';

interface OptionFourHomeProps {
  totalEnquiryCount: number;
  onSelectItem: (item: ProductItem) => void;
  onAddToEnquiry: (item: ProductItem) => void;
  onOpenGallery: (cat: CategoryId | 'all') => void;
  onOpenEnquiry: () => void;
  onOpenContact: (subject?: string, emailPrefill?: string) => void;
  onOpenAbout: () => void;
}

function MinimalArrow({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[15px] w-[15px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === 'left' ? (
        <>
          <path d="M20 12H4" />
          <path d="M9 7l-5 5 5 5" />
        </>
      ) : (
        <>
          <path d="M4 12h16" />
          <path d="M15 7l5 5-5 5" />
        </>
      )}
    </svg>
  );
}

const ACCORDION_STEPS: {
  id: CategoryId;
  title: string;
  body: string;
  cta: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    id: 'flowers',
    title: 'Hand-crafted flowers',
    body: CATEGORIES.flowers.description,
    cta: 'Explore Flowers',
    image: '/src/assets/images/nawal_lavender_hd_1798462467753.jpg',
    imageAlt: 'Lavender rose and hydrangea arrangement by Nawal Flowers',
  },
  {
    id: 'chocolates',
    title: 'French chocolates & truffles',
    body: CATEGORIES.chocolates.description,
    cta: 'View Chocolates',
    image: '/src/assets/images/nawal_packaging_hd_1798462466245.jpg',
    imageAlt: 'Signature Nawal Since 1989 gift bags and chocolate boxes',
  },
  {
    id: 'gifts',
    title: 'Gifts, giveaways & home decor',
    body: `${CATEGORIES.gifts.description} ${CATEGORIES.homedecor.description}`,
    cta: 'Explore Gifts & Decor',
    image: '/src/assets/images/nawal_candles_hd_1798462468864.jpg',
    imageAlt: 'Candlelit glass cylinders and home decor by Nawal Flowers',
  },
];

const LIVING_ITEMS: ProductItem[] = [
  ...CHOCOLATE_ITEMS,
  ...DECOR_ITEMS,
  ...FOOD_ITEMS,
];

const CRAFT_STORY_ITEMS: ProductItem[] = [
  FLOWER_ITEMS[4], // Cerise Rose & Orchid Bowl
  FLOWER_ITEMS[5], // Sculptural Vessel Bloom
  FLOWER_ITEMS[6], // Pink Rose & Hydrangea Dome
  FLOWER_ITEMS[7], // Gift Box & Floral Pairing
  FLOWER_ITEMS[8], // White Orchid Floral Wall
  FLOWER_ITEMS[9], // Candlelit Floral Tier
];

const GALLERY_STRIP_ITEMS: ProductItem[] = [
  FLOWER_ITEMS[1],
  FLOWER_ITEMS[2],
  CHOCOLATE_ITEMS[0],
  DECOR_ITEMS[0],
  FOOD_ITEMS[0],
  DECOR_ITEMS[3],
];

const TICKER_ITEMS = [
  'SINCE 1989',
  'ARTISTIC FLOWERS',
  'FRENCH TRUFFLES',
  'SENSUAL FOOD · 1ST FLOOR',
  'HOME DECOR',
  'GIFTS & GIVEAWAYS',
  'EVENT MANAGEMENT & DESIGN',
];

export function OptionFourHome({
  totalEnquiryCount,
  onSelectItem,
  onAddToEnquiry,
  onOpenGallery,
  onOpenEnquiry,
  onOpenContact,
  onOpenAbout,
}: OptionFourHomeProps) {
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const currencyRef = useRef<HTMLDivElement>(null);
  const [activeAccordion, setActiveAccordion] = useState(1);
  const [storyTab, setStoryTab] = useState<'milestones' | 'philosophy'>('milestones');
  const [storyIndex, setStoryIndex] = useState(0);
  const [footerEmail, setFooterEmail] = useState('');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!currencyOpen) return;
    const onOutsideClick = (e: MouseEvent) => {
      if (currencyRef.current && !currencyRef.current.contains(e.target as Node)) {
        setCurrencyOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCurrencyOpen(false);
    };
    document.addEventListener('mousedown', onOutsideClick);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutsideClick);
      document.removeEventListener('keydown', onEsc);
    };
  }, [currencyOpen]);

  // Carousel scroll states
  const flowerRailRef = useRef<HTMLDivElement>(null);
  const [flowerProgress, setFlowerProgress] = useState(0);
  const [flowerThumb, setFlowerThumb] = useState(32);

  const livingRailRef = useRef<HTMLDivElement>(null);
  const [livingProgress, setLivingProgress] = useState(0);
  const [livingThumb, setLivingThumb] = useState(34);
  const craftRailRef = useRef<HTMLDivElement>(null);
  const [craftProgress, setCraftProgress] = useState(0);
  const [craftThumb, setCraftThumb] = useState(34);

  const heroSectionRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLImageElement>(null);

  const updateRail = (
    el: HTMLDivElement | null,
    setThumb: (v: number) => void,
    setProg: (v: number) => void
  ) => {
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 2) {
      setThumb(100);
      setProg(0);
      return;
    }
    const ratio = Math.max(18, Math.min(82, (el.clientWidth / el.scrollWidth) * 100));
    setThumb(ratio);
    setProg((el.scrollLeft / max) * (100 - ratio));
  };

  useEffect(() => {
    const onResize = () => {
      updateRail(flowerRailRef.current, setFlowerThumb, setFlowerProgress);
      updateRail(livingRailRef.current, setLivingThumb, setLivingProgress);
      updateRail(craftRailRef.current, setCraftThumb, setCraftProgress);
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const handleScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        setHeaderScrolled(window.scrollY > 44);
        if (!prefersReduced && heroSectionRef.current && heroBgRef.current) {
          const rect = heroSectionRef.current.getBoundingClientRect();
          const vh = window.innerHeight || 900;
          if (rect.bottom > 0 && rect.top < vh) {
            const offset = Math.max(-14, Math.min(18, -rect.top * 0.14));
            heroBgRef.current.style.transform = `translate3d(0, ${offset}px, 0) scale(1.04)`;
          }
        }
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollRail = (el: HTMLDivElement | null, dir: -1 | 1) => {
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(280, Math.round(el.clientWidth * 0.72)), behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFooterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenContact('', footerEmail.trim());
    setFooterEmail('');
  };

  const activeStep = ACCORDION_STEPS[activeAccordion];
  const storyItems = storyTab === 'milestones' ? MILESTONES : QUOTE_SLIDES;
  const maxStoryIndex = Math.max(0, storyItems.length - 3);
  const safeStoryIndex = Math.min(storyIndex, maxStoryIndex);

  return (
    <div className="option-clairamor min-h-screen overflow-x-clip bg-white text-[#595B5A]">
      {/* 1. Ultra-Slim Top Announcement Bar — exact match to reference */}
      <div className="border-b border-[#EFECE8] bg-white text-[#4A3D34]">
        <div className="mx-auto flex h-[32px] max-w-[1440px] items-center justify-center px-4">
          <button
            type="button"
            onClick={() => onOpenContact()}
            className="cursor-pointer truncate text-[9.5px] font-medium uppercase tracking-[0.16em] text-[#4A3D34] transition-opacity hover:opacity-70"
          >
            {BRAND.contact.cityCountry} — {BRAND.since}
          </button>
        </div>
      </div>

      {/* 2. Floating Transparent-to-Solid Two-Row Editorial Header */}
      <header
        className={`fixed right-0 left-0 z-40 transition-[top,background-color,border-color,color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          headerScrolled
            ? 'top-0 border-b border-[#DDD7D2] bg-white/95 text-[#4A3D34] shadow-[0_6px_28px_-18px_rgba(74,61,52,0.35)] backdrop-blur-md'
            : 'top-[32px] border-b border-white/10 bg-transparent text-white'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          {/* Top Row */}
          <div className="grid h-[64px] grid-cols-3 items-center sm:h-[68px]">
            <div className="flex items-center justify-start gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="flex h-9 w-9 cursor-pointer items-center justify-center lg:hidden"
              >
                <Menu className="h-5 w-5 stroke-[1.4]" />
              </button>
              <div ref={currencyRef} className="relative hidden lg:block">
                <button
                  type="button"
                  onClick={() => setCurrencyOpen((prev) => !prev)}
                  aria-expanded={currencyOpen}
                  aria-haspopup="menu"
                  aria-label="Region and currency: Bahrain, BHD"
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap text-[11px] font-medium tracking-[0.04em] opacity-95 transition-opacity hover:opacity-100"
                >
                  <span
                    className={`relative inline-flex h-[18px] w-[18px] shrink-0 overflow-hidden rounded-full ring-1 ${
                      headerScrolled ? 'ring-black/10' : 'ring-white/25'
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-full w-full"
                      aria-hidden="true"
                    >
                      <rect width="24" height="24" fill="#CE1126" />
                      <polygon
                        fill="#FFFFFF"
                        points="0,0 7.2,0 11.4,2.4 7.2,4.8 11.4,7.2 7.2,9.6 11.4,12 7.2,14.4 11.4,16.8 7.2,19.2 11.4,21.6 7.2,24 0,24"
                      />
                    </svg>
                  </span>
                  <span>BHD BD</span>
                  <ChevronDown
                    className={`h-3 w-3 shrink-0 stroke-[1.7] opacity-85 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      currencyOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </button>

                {currencyOpen && (
                  <div
                    role="menu"
                    className="animate-modal-in absolute top-full left-0 mt-3 w-[232px] border border-[#DDD7D2] bg-white p-1.5 text-[#4A3D34] shadow-[0_14px_34px_-16px_rgba(47,38,33,0.38)]"
                  >
                    <div
                      role="menuitem"
                      className="flex items-center gap-2.5 bg-[#F4F2F0] px-3 py-2.5"
                    >
                      <span className="inline-flex h-[18px] w-[18px] shrink-0 overflow-hidden rounded-full ring-1 ring-black/10">
                        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
                          <rect width="24" height="24" fill="#CE1126" />
                          <polygon
                            fill="#FFFFFF"
                            points="0,0 7.2,0 11.4,2.4 7.2,4.8 11.4,7.2 7.2,9.6 11.4,12 7.2,14.4 11.4,16.8 7.2,19.2 11.4,21.6 7.2,24 0,24"
                          />
                        </svg>
                      </span>
                      <div className="min-w-0 leading-tight">
                        <p className="text-[11.5px] font-semibold text-[#4A3D34]">
                          Bahrain · BHD (BD)
                        </p>
                        <p className="mt-0.5 truncate text-[10.5px] text-[#838584]">
                          {BRAND.contact.cityCountry}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setCurrencyOpen(false);
                        onOpenContact();
                      }}
                      className="mt-1 flex w-full cursor-pointer items-center justify-between px-3 py-2 text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#595B5A] transition-colors hover:bg-[#FAF9F8] hover:text-[#4A3D34]"
                    >
                      <span>Price on Enquiry</span>
                      <ArrowRight className="h-3 w-3 stroke-[1.5]" />
                    </button>
                  </div>
                )}
              </div>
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
                  className={`h-[40px] w-auto object-contain transition-[filter] duration-300 sm:h-[46px] ${
                    headerScrolled ? '' : 'brightness-0 invert'
                  }`}
                />
              </a>
            </div>

            <div className="flex items-center justify-end gap-3 sm:gap-5">
              <button
                type="button"
                onClick={() => onOpenGallery('all')}
                aria-label="Search collection"
                className="flex h-9 w-9 cursor-pointer items-center justify-center opacity-90 transition-opacity hover:opacity-100"
              >
                <Search className="h-[17px] w-[17px] stroke-[1.35]" />
              </button>
              <button
                type="button"
                onClick={() => onOpenContact()}
                aria-label="Contact Nawal Flowers"
                className="hidden h-9 w-9 cursor-pointer items-center justify-center opacity-90 transition-opacity hover:opacity-100 sm:flex"
              >
                <Mail className="h-[17px] w-[17px] stroke-[1.35]" />
              </button>
              <button
                type="button"
                onClick={onOpenEnquiry}
                aria-label={`Open enquiry bag (${totalEnquiryCount} items)`}
                className="relative flex h-9 w-9 cursor-pointer items-center justify-center opacity-90 transition-opacity hover:opacity-100"
              >
                <ShoppingBag className="h-[17px] w-[17px] stroke-[1.35]" />
                {totalEnquiryCount > 0 && (
                  <span
                    className={`absolute top-1 right-0.5 flex h-[15px] min-w-[15px] items-center justify-center rounded-full px-1 text-[9px] font-medium tabular-nums ${
                      headerScrolled
                        ? 'bg-[#4A3D34] text-white'
                        : 'bg-white text-[#4A3D34]'
                    }`}
                  >
                    {totalEnquiryCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Centered Second Row Navigation (matches Clairamor) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-center gap-8 pb-3.5 lg:flex"
          >
            {[
              { label: 'Artistic Flowers', onClick: () => scrollToSection('opt4-flowers') },
              { label: 'Exquisite Chocolates', onClick: () => scrollToSection('opt4-living') },
              { label: 'Sensual Food', onClick: () => onOpenGallery('food') },
              { label: 'Home Decor', onClick: () => onOpenGallery('homedecor') },
              { label: 'Event Design', onClick: () => scrollToSection('opt4-events') },
              { label: 'About Nawal', onClick: onOpenAbout },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className="nawal-nav-link cursor-pointer whitespace-nowrap text-[11.5px] font-normal tracking-[0.03em] opacity-92 transition-opacity hover:opacity-100"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="animate-backdrop-in fixed inset-0 z-50 bg-[#2F2621]/50 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="animate-drawer-left flex h-full w-[84%] max-w-[320px] flex-col overflow-y-auto overscroll-contain bg-white p-6 text-[#4A3D34] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E8E3DE] pb-4">
              <img src={BRAND.logo} alt="Nawal Flowers" className="h-9 w-auto" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-9 w-9 cursor-pointer items-center justify-center"
              >
                <X className="h-5 w-5 stroke-[1.4]" />
              </button>
            </div>
            <nav className="mt-6 flex flex-col divide-y divide-[#F4F2F0]">
              {[
                { label: 'ARTISTIC FLOWERS', fn: () => scrollToSection('opt4-flowers') },
                { label: 'EXQUISITE CHOCOLATES', fn: () => onOpenGallery('chocolates') },
                { label: 'SENSUAL FOOD', fn: () => onOpenGallery('food') },
                { label: 'HOME DECOR', fn: () => onOpenGallery('homedecor') },
                { label: 'GIFTS & GIVEAWAYS', fn: () => onOpenGallery('gifts') },
                { label: 'EVENT DESIGN', fn: () => scrollToSection('opt4-events') },
                { label: 'ABOUT US', fn: onOpenAbout },
                { label: 'CONTACT', fn: () => onOpenContact() },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    link.fn();
                  }}
                  className="font-clairamor cursor-pointer py-3.5 text-left text-[20px] tracking-[0.04em] text-[#4A3D34]"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="mt-auto border-t border-[#E8E3DE] pt-5">
              <div className="flex items-center gap-2.5 text-[11.5px] font-medium text-[#4A3D34]">
                <span className="inline-flex h-[18px] w-[18px] shrink-0 overflow-hidden rounded-full ring-1 ring-black/10">
                  <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
                    <rect width="24" height="24" fill="#CE1126" />
                    <polygon
                      fill="#FFFFFF"
                      points="0,0 7.2,0 11.4,2.4 7.2,4.8 11.4,7.2 7.2,9.6 11.4,12 7.2,14.4 11.4,16.8 7.2,19.2 11.4,21.6 7.2,24 0,24"
                    />
                  </svg>
                </span>
                <span>Bahrain · BHD (BD)</span>
              </div>
              <p className="mt-1 text-[11px] text-[#838584]">
                {BRAND.contact.cityCountry} · Price on enquiry
              </p>
            </div>
          </div>
        </div>
      )}

      <main>
        {/* 3. Full-Bleed Dark Editorial Hero Banner */}
        <section
          ref={heroSectionRef}
          className="relative flex min-h-[500px] w-full items-end overflow-hidden bg-[#2A221D] sm:min-h-[640px] lg:min-h-[720px]"
        >
          <div className="hero-ken-burns absolute inset-0">
            <img
              ref={heroBgRef}
              src="/assets/aistudio/slide01-1170x470_dcd8617c.jpg"
              alt={BRAND.eventBannerAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center will-change-transform"
            />
          </div>

          {/* Lighter warm espresso gradient scrim so white orchids shine through while keeping text crisp */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#211A15]/68 via-[#211A15]/22 to-[#211A15]/42" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#211A15]/55 via-[#211A15]/14 to-transparent" />

          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-12 pt-36 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20">
            <div className="max-w-[540px]">
              <h1
                className="animate-hero-copy font-clairamor text-[36px] font-normal uppercase leading-[1.06] tracking-[0.03em] text-white sm:text-[54px] lg:text-[62px]"
                style={{ animationDelay: '60ms' }}
              >
                Crafted,
                <br />
                Since 1989.
              </h1>
              <p
                className="animate-hero-copy mt-4 max-w-[400px] text-[13px] font-light leading-[1.6] text-white/88 sm:text-[14px]"
                style={{ animationDelay: '180ms' }}
              >
                Founded and managed by {BRAND.founder} with a deeply-rooted passion for
                flowers and chocolates.
              </p>
              <div
                className="animate-hero-copy mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
                style={{ animationDelay: '300ms' }}
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('opt4-flowers')}
                  className="inline-flex h-[42px] cursor-pointer items-center justify-center whitespace-nowrap rounded-none bg-white px-7 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4A3D34] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#F4F2F0] active:translate-y-0"
                >
                  Explore Flowers
                </button>
                <button
                  type="button"
                  onClick={() => onOpenContact('Event Management & Design')}
                  className="inline-flex h-[42px] cursor-pointer items-center justify-center whitespace-nowrap rounded-none bg-[#5A4A40]/92 px-7 text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#4A3D34] active:translate-y-0"
                >
                  Event Enquiry
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Signature Horizontal Product Carousel — ARTISTIC FLOWERS */}
        <section id="opt4-flowers" className="w-full py-14 sm:py-18 lg:py-20">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
            <Reveal variant="up">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 sm:mb-8">
                <h2 className="font-clairamor text-[28px] font-normal uppercase leading-tight tracking-[0.04em] text-black sm:text-[36px] lg:text-[42px]">
                  Artistic Flowers
                </h2>
                <button
                  type="button"
                  onClick={() => onOpenGallery('flowers')}
                  className="hidden h-[36px] cursor-pointer items-center justify-center whitespace-nowrap rounded-none border border-[#4A3D34] px-6 text-[9.5px] font-medium uppercase tracking-[0.14em] text-[#4A3D34] transition-colors duration-300 hover:bg-[#4A3D34] hover:text-white sm:inline-flex"
                >
                  Explore the Collection
                </button>
              </div>
            </Reveal>
          </div>

          {/* Left aligned to header container, right peeks flush to viewport edge */}
          <Reveal variant="up" delay={80}>
            <div className="pl-5 sm:pl-8 lg:pl-[max(2.5rem,calc((100%-1440px)/2+2.5rem))]">
              <div
                ref={flowerRailRef}
                onScroll={() =>
                  updateRail(flowerRailRef.current, setFlowerThumb, setFlowerProgress)
                }
                className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:gap-5"
              >
                {FLOWER_ITEMS.slice(0, 10).map((item) => {
                  const failed = imgErrors[item.id];
                  return (
                    <article
                      key={item.id}
                      onClick={() => onSelectItem(item)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectItem(item);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      className="group flex w-[78vw] max-w-[330px] shrink-0 cursor-pointer snap-start flex-col text-left last:mr-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A3D34] sm:w-[44vw] sm:max-w-none sm:last:mr-8 lg:w-[calc((100%-60px)/3.32)] lg:max-w-[400px] lg:last:mr-10"
                    >
                      <div className="relative aspect-[3/3.55] w-full overflow-hidden rounded-none bg-[#F4F2F0]">
                        {!failed ? (
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setImgErrors((p) => ({ ...p, [item.id]: true }))
                            }
                            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#9E8677]">
                            <Flower2 className="h-8 w-8 stroke-[1.2]" />
                            <span className="font-clairamor text-lg">{item.title}</span>
                          </div>
                        )}

                        {/* Quiet slide-up enquiry bar matching sharp editorial aesthetic */}
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 items-center gap-0 opacity-0 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100"
                        >
                          <button
                            type="button"
                            onClick={() => onAddToEnquiry(item)}
                            className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-none bg-[#4A3D34]/95 text-[10px] font-medium uppercase tracking-[0.13em] text-white transition-colors hover:bg-[#5A4A40]"
                          >
                            <Plus className="h-3 w-3 stroke-[2]" />
                            Add to Enquiry
                          </button>
                          <button
                            type="button"
                            onClick={() => onSelectItem(item)}
                            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-none border-t border-l border-[#DDD7D2] bg-white/95 px-5 text-[10px] font-medium uppercase tracking-[0.13em] text-[#4A3D34] transition-colors hover:bg-[#F4F2F0]"
                          >
                            Details
                          </button>
                        </div>
                      </div>

                      <div className="mt-3.5 flex flex-col gap-0.5">
                        <span className="text-[10px] font-normal text-[#838584]">
                          {item.categoryLabel}
                        </span>
                        <h3 className="font-sans text-[13.5px] font-medium leading-snug text-[#4A3D34] transition-colors group-hover:text-[#9E8677]">
                          {item.title}
                        </h3>
                        <span className="mt-0.5 text-[12px] font-semibold text-[#4A3D34]">
                          Price on enquiry
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Scrubber track left + thin minimal arrows right (exact Clairamor pattern) */}
            <div className="mx-auto mt-7 flex max-w-[1440px] items-center gap-6 px-5 sm:px-8 lg:px-10">
              <div className="relative h-[1.5px] flex-1 overflow-hidden bg-[#E5E0DC]">
                <div
                  className="absolute top-0 left-0 h-full bg-[#4A3D34] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    width: `${flowerThumb}%`,
                    transform: `translateX(${(flowerProgress / Math.max(flowerThumb, 1)) * 100}%)`,
                  }}
                />
              </div>
              <div className="flex shrink-0 items-center gap-2 text-[#4A3D34] sm:gap-3">
                <button
                  type="button"
                  onClick={() => scrollRail(flowerRailRef.current, -1)}
                  aria-label="Previous flower arrangements"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DDD7D2] bg-white opacity-90 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#4A3D34] hover:opacity-100 active:scale-95 sm:h-7 sm:w-7 sm:rounded-none sm:border-transparent sm:bg-transparent sm:opacity-75 sm:hover:-translate-x-0.5"
                >
                  <MinimalArrow direction="left" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail(flowerRailRef.current, 1)}
                  aria-label="Next flower arrangements"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DDD7D2] bg-white opacity-90 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#4A3D34] hover:opacity-100 active:scale-95 sm:h-7 sm:w-7 sm:rounded-none sm:border-transparent sm:bg-transparent sm:opacity-75 sm:hover:translate-x-0.5"
                >
                  <MinimalArrow direction="right" />
                </button>
              </div>
            </div>
            {/* Mobile-only CTA button positioned below the arrows */}
            <div className="mt-6 px-5 sm:hidden">
              <button
                type="button"
                onClick={() => onOpenGallery('flowers')}
                className="inline-flex h-[40px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-none border border-[#4A3D34] px-6 text-[10px] font-medium uppercase tracking-[0.14em] text-[#4A3D34] transition-colors duration-300 hover:bg-[#4A3D34] hover:text-white active:scale-[0.99]"
              >
                Explore the Collection
              </button>
            </div>
          </Reveal>
        </section>

        {/* 5. Full-Bleed 50/50 Dual Portrait Banners */}
        <section className="grid w-full grid-cols-1 md:grid-cols-2">
          {[
            {
              id: 'flowers' as CategoryId,
              title: 'ARTISTIC FLOWERS',
              cta: 'EXPLORE FLOWERS',
              image: '/assets/nawal/flower_08.jpg',
              alt: 'Coral rose sculpture by Nawal Flowers',
            },
            {
              id: 'chocolates' as CategoryId,
              title: 'EXQUISITE CHOCOLATES',
              cta: 'VIEW CHOCOLATES',
              image: '/assets/nawal/chocolate_01.jpg',
              alt: 'Classic French chocolate assortment by Nawal Flowers',
            },
          ].map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => onOpenGallery(tile.id)}
              className="group relative aspect-[4/4.35] w-full cursor-pointer overflow-hidden rounded-none bg-[#2A221D] text-left md:aspect-auto md:min-h-[540px] lg:min-h-[620px]"
            >
              <img
                src={tile.image}
                alt={tile.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211A15]/78 via-[#211A15]/18 to-transparent" />
              <div className="absolute right-7 bottom-8 left-7 sm:right-10 sm:bottom-10 sm:left-10">
                <h2 className="font-clairamor text-[30px] font-normal uppercase leading-tight tracking-[0.04em] text-white sm:text-[38px] lg:text-[42px]">
                  {tile.title}
                </h2>
                <span className="mt-2.5 inline-block border-b border-white pb-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-white/95 transition-opacity group-hover:opacity-75">
                  {tile.cta}
                </span>
              </div>
            </button>
          ))}
        </section>

        {/* 6. Soft Cream Split Accordion — MADE WITH CARE */}
        <section className="mx-auto max-w-[1440px] px-5 pt-14 sm:px-8 lg:px-10 lg:pt-20">
          <div className="grid grid-cols-1 items-stretch bg-[#F4F2F0] lg:grid-cols-12">
            {/* Left Accordion Column */}
            <div className="flex flex-col justify-between p-7 sm:p-11 lg:col-span-5 lg:p-14">
              <Reveal variant="up">
                <div>
                  <h2 className="font-clairamor text-[30px] font-normal uppercase leading-tight tracking-[0.04em] text-black sm:text-[36px]">
                    Made With Care
                  </h2>
                  <p className="mt-2 max-w-[340px] text-[12.5px] leading-relaxed text-[#595B5A]">
                    Our products are created with great attention to detail — hand-crafted
                    and individually styled since 1989.
                  </p>
                </div>
              </Reveal>

              <div className="mt-10 divide-y divide-[#D6CEC7] border-y border-[#D6CEC7] lg:mt-16">
                {ACCORDION_STEPS.map((step, idx) => {
                  const isOpen = idx === activeAccordion;
                  return (
                    <div key={step.id} className="py-4">
                      <button
                        type="button"
                        onClick={() => setActiveAccordion(idx)}
                        aria-expanded={isOpen}
                        className="group flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                      >
                        <span
                          className={`font-clairamor text-[21px] tracking-[0.02em] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen
                              ? 'translate-x-0.5 text-[#4A3D34]'
                              : 'text-[#838584] group-hover:translate-x-0.5 group-hover:text-[#4A3D34]'
                          }`}
                        >
                          {step.title}
                        </span>
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center text-[#838584] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen ? 'rotate-45 text-[#4A3D34]' : 'rotate-0'
                          }`}
                        >
                          <Plus className="h-4 w-4 stroke-[1.3]" />
                        </span>
                      </button>

                      {/* Smooth GPU-friendly CSS grid-row accordion expansion */}
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="pt-3">
                            <p className="text-[12.5px] leading-[1.68] text-[#595B5A]">
                              {step.body}
                            </p>
                            <button
                              type="button"
                              onClick={() => onOpenGallery(step.id)}
                              className="nawal-nav-link mt-4 inline-block cursor-pointer pb-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4A3D34]"
                            >
                              {step.cta}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Dynamic Editorial Photo with smooth cross-fade + scale settle */}
            <div className="relative min-h-[340px] w-full overflow-hidden bg-[#EAE5E0] sm:min-h-[440px] lg:col-span-7 lg:min-h-[540px]">
              {ACCORDION_STEPS.map((step, idx) => (
                <img
                  key={step.id}
                  src={step.image}
                  alt={step.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    idx === activeAccordion
                      ? 'scale-100 opacity-100'
                      : 'scale-[1.04] opacity-0'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 7. Crisp White 50/50 Feature Split — EVENT DESIGN MADE JUST FOR YOU */}
        <section
          id="opt4-events"
          className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-10 lg:py-20"
        >
          <div className="grid grid-cols-1 items-center gap-10 border-b border-[#E8E3DE] pb-14 lg:grid-cols-12 lg:gap-12 lg:pb-16">
            <Reveal variant="up" className="lg:col-span-5">
              <h2 className="font-clairamor text-[34px] font-normal uppercase leading-[1.08] tracking-[0.03em] text-black sm:text-[42px] lg:text-[46px]">
                Event Design
                <br />
                Made Just
                <br />
                For You
              </h2>
              <p className="mt-6 max-w-[400px] text-[13px] font-medium text-[#4A3D34]">
                {CATEGORIES.events.tagline}
              </p>
              <p className="mt-2.5 max-w-[400px] text-[12.5px] leading-[1.72] text-[#595B5A]">
                {CATEGORIES.events.description}
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onOpenContact('Event Management & Design')}
                  className="inline-flex h-[40px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-none bg-[#4A3D34] px-7 text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#5A4A40] active:translate-y-0 sm:w-auto"
                >
                  Enquire With Nawal
                </button>
              </div>
            </Reveal>

            <Reveal variant="scale" delay={100} className="lg:col-span-7">
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-none bg-[#F4F2F0] lg:aspect-[16/11]">
                <img
                  src="/src/assets/images/nawal_candelabra_hd_1798462468826.jpg"
                  alt="Ivory candelabra event floral centerpiece by Nawal Flowers"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[center_42%] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* 8. Centered Toggle Band — MILESTONES & PHILOSOPHY (100% authentic heritage) */}
        <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-10 lg:pb-20">
          <Reveal variant="up">
            <div className="text-center">
              <h2 className="font-clairamor text-[32px] font-normal uppercase tracking-[0.04em] text-black sm:text-[40px]">
                Milestones &amp; Philosophy
              </h2>
              <div className="mt-5 inline-flex items-center border border-[#DDD7D2]">
                <button
                  type="button"
                  onClick={() => {
                    setStoryTab('milestones');
                    setStoryIndex(0);
                  }}
                  className={`h-[34px] cursor-pointer px-6 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    storyTab === 'milestones'
                      ? 'bg-[#4A3D34] text-white'
                      : 'bg-white text-[#595B5A] hover:text-[#4A3D34]'
                  }`}
                >
                  Milestones
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStoryTab('philosophy');
                    setStoryIndex(0);
                  }}
                  className={`h-[34px] cursor-pointer px-6 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    storyTab === 'philosophy'
                      ? 'bg-[#4A3D34] text-white'
                      : 'bg-white text-[#595B5A] hover:text-[#4A3D34]'
                  }`}
                >
                  Philosophy
                </button>
              </div>
            </div>

            {/* Summary Strip matching reference layout */}
            <div className="mt-8 flex flex-col items-start justify-between gap-4 border border-[#ECE8E4] bg-[#F4F2F0] px-6 py-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DDD7D2] bg-white font-clairamor text-[13px] text-[#4A3D34]">
                  89
                </span>
                <div>
                  <p className="text-[13px] font-medium text-[#4A3D34]">
                    {BRAND.name} · {BRAND.since}
                  </p>
                  <p className="text-[11.5px] text-[#838584]">
                    Founded and managed by {BRAND.founder} · {BRAND.contact.cityCountry}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenAbout}
                className="w-full cursor-pointer border border-[#DDD7D2] bg-white px-5 py-2.5 text-center text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#4A3D34] transition-colors hover:border-[#4A3D34] sm:w-auto sm:py-2"
              >
                Read Our Story
              </button>
            </div>

            {/* 3-Column Carousel Cards with Side Circular Arrows */}
            <div className="relative mt-6">
              <button
                type="button"
                onClick={() => setStoryIndex((i) => Math.max(0, i - 1))}
                disabled={safeStoryIndex === 0}
                aria-label="Previous items"
                className={`absolute top-1/2 -left-4 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#DDD7D2] bg-white text-[#4A3D34] shadow-sm transition-opacity md:flex ${
                  safeStoryIndex === 0
                    ? 'cursor-not-allowed opacity-35'
                    : 'cursor-pointer hover:border-[#4A3D34]'
                }`}
              >
                <ChevronLeft className="h-4 w-4 stroke-[1.5]" />
              </button>

              <button
                type="button"
                onClick={() => setStoryIndex((i) => Math.min(maxStoryIndex, i + 1))}
                disabled={safeStoryIndex >= maxStoryIndex}
                aria-label="Next items"
                className={`absolute top-1/2 -right-4 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#DDD7D2] bg-white text-[#4A3D34] shadow-sm transition-opacity md:flex ${
                  safeStoryIndex >= maxStoryIndex
                    ? 'cursor-not-allowed opacity-35'
                    : 'cursor-pointer hover:border-[#4A3D34]'
                }`}
              >
                <ChevronRight className="h-4 w-4 stroke-[1.5]" />
              </button>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {storyItems.slice(safeStoryIndex, safeStoryIndex + 3).map((entry) => {
                  if (storyTab === 'milestones') {
                    const m = entry as (typeof MILESTONES)[number];
                    return (
                      <div
                        key={m.year}
                        className="animate-quote-in flex min-h-[190px] flex-col justify-between border border-[#ECE8E4] bg-[#FAF9F8] p-6"
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#4A3D34] font-clairamor text-[13px] tabular-nums text-white">
                            {m.year.slice(-2)}
                          </span>
                          <div>
                            <p className="font-clairamor text-[24px] leading-none tabular-nums text-[#4A3D34]">
                              {m.year}
                            </p>
                            <p className="mt-1 text-[10.5px] uppercase tracking-[0.1em] text-[#9E8677]">
                              Milestone
                            </p>
                          </div>
                        </div>
                        <p className="mt-5 text-[13px] leading-[1.68] text-[#595B5A]">
                          {m.detail.replace(`${m.year} — `, '')}
                        </p>
                      </div>
                    );
                  }
                  const q = entry as (typeof QUOTE_SLIDES)[number];
                  return (
                    <div
                      key={q.kicker}
                      className="animate-quote-in flex min-h-[190px] flex-col justify-between border border-[#ECE8E4] bg-[#FAF9F8] p-6"
                    >
                      <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#9E8677]">
                        {q.kicker}
                      </p>
                      <p className="my-4 font-clairamor text-[19px] leading-[1.45] text-[#4A3D34]">
                        {q.quote}
                      </p>
                      <p className="text-[11px] font-medium text-[#838584]">
                        {q.attribution}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Mobile Prev/Next controls so all 5 milestones & quotes are reachable on phones */}
              <div className="mt-5 flex items-center justify-center gap-4 md:hidden">
                <button
                  type="button"
                  onClick={() => setStoryIndex((i) => Math.max(0, i - 1))}
                  disabled={safeStoryIndex === 0}
                  aria-label="Previous items"
                  className={`flex h-9 w-9 items-center justify-center rounded-full border border-[#DDD7D2] bg-white text-[#4A3D34] transition-opacity ${
                    safeStoryIndex === 0
                      ? 'cursor-not-allowed opacity-35'
                      : 'cursor-pointer active:scale-95'
                  }`}
                >
                  <ChevronLeft className="h-4 w-4 stroke-[1.5]" />
                </button>
                <span className="min-w-[44px] text-center text-[11px] font-medium tabular-nums text-[#838584]">
                  {safeStoryIndex + 1} / {maxStoryIndex + 1}
                </span>
                <button
                  type="button"
                  onClick={() => setStoryIndex((i) => Math.min(maxStoryIndex, i + 1))}
                  disabled={safeStoryIndex >= maxStoryIndex}
                  aria-label="Next items"
                  className={`flex h-9 w-9 items-center justify-center rounded-full border border-[#DDD7D2] bg-white text-[#4A3D34] transition-opacity ${
                    safeStoryIndex >= maxStoryIndex
                      ? 'cursor-not-allowed opacity-35'
                      : 'cursor-pointer active:scale-95'
                  }`}
                >
                  <ChevronRight className="h-4 w-4 stroke-[1.5]" />
                </button>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 9. Split Dramatic Feature + Right Bordered Showcase Carousel — CHOCOLATES & LIVING */}
        <section id="opt4-living" className="grid w-full grid-cols-1 border-y border-[#E8E3DE] lg:grid-cols-12">
          <button
            type="button"
            onClick={() => onSelectItem(CHOCOLATE_ITEMS[2])}
            aria-label={`View ${CHOCOLATE_ITEMS[2].title}`}
            className="group relative min-h-[340px] w-full cursor-pointer overflow-hidden bg-[#2A221D] text-left lg:col-span-5 lg:min-h-[520px]"
          >
            <img
              src="/src/assets/images/nawal_choc_tray_hd_1798462469059.jpg"
              alt={CHOCOLATE_ITEMS[2].title}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
          </button>

          <div className="flex min-w-0 flex-col justify-center overflow-hidden bg-white py-12 lg:col-span-7 lg:py-14">
            <div className="px-5 sm:px-8 lg:px-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="font-clairamor text-[28px] font-normal uppercase leading-tight tracking-[0.04em] text-black sm:text-[34px]">
                    Chocolates, Food &amp; Living
                  </h2>
                  <p className="mt-2 max-w-[520px] text-[12.5px] leading-[1.65] text-[#595B5A]">
                    {CATEGORIES.food.description}
                  </p>
                </div>
                <div className="hidden shrink-0 items-center gap-2 text-[#4A3D34] sm:flex">
                  <button
                    type="button"
                    onClick={() => scrollRail(livingRailRef.current, -1)}
                    aria-label="Previous chocolates and living items"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-none border border-transparent bg-transparent opacity-75 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-x-0.5 hover:border-[#4A3D34] hover:opacity-100 active:scale-95"
                  >
                    <MinimalArrow direction="left" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollRail(livingRailRef.current, 1)}
                    aria-label="Next chocolates and living items"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-none border border-transparent bg-transparent opacity-75 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-0.5 hover:border-[#4A3D34] hover:opacity-100 active:scale-95"
                  >
                    <MinimalArrow direction="right" />
                  </button>
                </div>
              </div>
            </div>

            {/* Outer left padding prevents scroll-snap from ever clipping card border/text against the left photo */}
            <div className="mt-8 pl-5 sm:pl-8 lg:pl-10">
              <div
                ref={livingRailRef}
                onScroll={() =>
                  updateRail(livingRailRef.current, setLivingThumb, setLivingProgress)
                }
                className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 sm:gap-5"
              >
                {LIVING_ITEMS.filter((item) => item.id !== CHOCOLATE_ITEMS[2].id).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="group flex w-[68vw] max-w-[260px] shrink-0 cursor-pointer snap-start flex-col text-left last:mr-5 sm:w-[236px] sm:last:mr-8 lg:last:mr-10"
                  >
                    <div className="aspect-square w-full overflow-hidden border border-[#E5E0DC] bg-white p-3 transition-colors duration-300 group-hover:border-[#A4978F]">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <span className="font-clairamor mt-3 w-full truncate text-[15px] uppercase tracking-[0.06em] text-[#4A3D34] transition-colors group-hover:text-[#9E8677]">
                      {item.title}
                    </span>
                    <span className="mt-0.5 w-full truncate text-[10.5px] uppercase tracking-[0.08em] text-[#838584]">
                      {item.categoryLabel}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile-only progress hairline + navigation arrows positioned below the cards */}
            <div className="mt-6 flex items-center gap-6 px-5 sm:hidden">
              <div className="relative h-[1.5px] flex-1 overflow-hidden bg-[#E5E0DC]">
                <div
                  className="absolute top-0 left-0 h-full bg-[#4A3D34] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    width: `${livingThumb}%`,
                    transform: `translateX(${(livingProgress / Math.max(livingThumb, 1)) * 100}%)`,
                  }}
                />
              </div>
              <div className="flex shrink-0 items-center gap-2 text-[#4A3D34]">
                <button
                  type="button"
                  onClick={() => scrollRail(livingRailRef.current, -1)}
                  aria-label="Previous chocolates and living items"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DDD7D2] bg-white opacity-90 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#4A3D34] hover:opacity-100 active:scale-95"
                >
                  <MinimalArrow direction="left" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail(livingRailRef.current, 1)}
                  aria-label="Next chocolates and living items"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DDD7D2] bg-white opacity-90 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#4A3D34] hover:opacity-100 active:scale-95"
                >
                  <MinimalArrow direction="right" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Soft Cream Full-Width Story Carousel — OUR CRAFT, OUR HERITAGE */}
        <section className="w-full bg-[#F4F2F0] py-16 lg:py-20">
          <div className="mx-auto max-w-[1440px] px-5 text-center sm:px-8 lg:px-10">
            <Reveal variant="up">
              <h2 className="font-clairamor text-[32px] font-normal uppercase tracking-[0.04em] text-black sm:text-[42px]">
                Our Craft, Our Heritage
              </h2>
              <p className="mx-auto mt-2.5 max-w-[540px] text-[12.5px] leading-relaxed text-[#595B5A]">
                “{BRAND.founderQuote}” — {BRAND.founder}
              </p>
            </Reveal>
          </div>

          <Reveal variant="up" delay={90}>
            <div className="mt-10 pl-5 sm:pl-8 lg:pl-[max(2.5rem,calc((100%-1440px)/2+2.5rem))]">
              <div
                ref={craftRailRef}
                onScroll={() =>
                  updateRail(craftRailRef.current, setCraftThumb, setCraftProgress)
                }
                className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:gap-5"
              >
                {CRAFT_STORY_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="group relative aspect-[3/3.9] w-[76vw] max-w-[300px] shrink-0 cursor-pointer snap-start overflow-hidden rounded-none bg-[#E8E3DE] text-left last:mr-5 sm:w-[42vw] sm:max-w-none sm:last:mr-8 lg:w-[calc((100%-60px)/3.38)] lg:max-w-[380px] lg:last:mr-10"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mx-auto mt-6 flex max-w-[1440px] items-center gap-6 px-5 sm:px-8 lg:px-10">
              <div className="relative h-[1.5px] flex-1 overflow-hidden bg-[#D9D2CC]">
                <div
                  className="absolute top-0 left-0 h-full bg-[#4A3D34] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    width: `${craftThumb}%`,
                    transform: `translateX(${(craftProgress / Math.max(craftThumb, 1)) * 100}%)`,
                  }}
                />
              </div>
              <div className="flex shrink-0 items-center gap-2 text-[#4A3D34] sm:gap-3">
                <button
                  type="button"
                  onClick={() => scrollRail(craftRailRef.current, -1)}
                  aria-label="Previous craft stories"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#CFC7C0] bg-white opacity-90 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#4A3D34] hover:opacity-100 active:scale-95 sm:h-7 sm:w-7 sm:rounded-none sm:border-transparent sm:bg-transparent sm:opacity-75 sm:hover:-translate-x-0.5"
                >
                  <MinimalArrow direction="left" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail(craftRailRef.current, 1)}
                  aria-label="Next craft stories"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#CFC7C0] bg-white opacity-90 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#4A3D34] hover:opacity-100 active:scale-95 sm:h-7 sm:w-7 sm:rounded-none sm:border-transparent sm:bg-transparent sm:opacity-75 sm:hover:translate-x-0.5"
                >
                  <MinimalArrow direction="right" />
                </button>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 11. Full-Bleed Edge-to-Edge Gallery Strip — OUR GALLERY */}
        <section className="w-full py-16 lg:py-20">
          <div className="mx-auto max-w-[1440px] px-5 text-center sm:px-8 lg:px-10">
            <Reveal variant="up">
              <h2 className="font-clairamor text-[32px] font-normal uppercase tracking-[0.04em] text-black sm:text-[42px]">
                Our Gallery
              </h2>
              <p className="mt-1.5 text-[12.5px] text-[#838584]">
                A closer look at our original archive of {ALL_ITEMS.length} creations since 1989.
              </p>
            </Reveal>
          </div>

          <div className="mt-9">
            <MobileRail
              label="Our Gallery"
              variant="outline"
              arrowsVisibilityClass="sm:hidden"
              arrowsClassName="mt-5 px-5"
              trackClassName="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 sm:grid sm:grid-cols-3 sm:gap-1.5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-6"
            >
              {GALLERY_STRIP_ITEMS.map((item, idx) => (
                <Reveal
                  key={item.id}
                  variant="fade"
                  delay={idx * 55}
                  className="w-[68vw] max-w-[260px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                >
                  <button
                    type="button"
                    onClick={() => onOpenGallery(item.category)}
                    className="group relative aspect-[4/4.6] w-full cursor-pointer overflow-hidden rounded-none bg-[#F4F2F0]"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-[#211A15]/0 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-[#211A15]/18" />
                  </button>
                </Reveal>
              ))}
            </MobileRail>
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => onOpenGallery('all')}
              className="inline-flex h-[38px] cursor-pointer items-center justify-center rounded-none bg-[#4A3D34] px-8 text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5A4A40]"
            >
              View All {ALL_ITEMS.length} Creations
            </button>
          </div>
        </section>

        {/* 12. Hairline-Bordered Heritage Ticker Strip with + Separators */}
        <div className="overflow-hidden border-y border-[#4A3D34]/20 bg-white py-3.5">
          <div className="animate-nawal-marquee flex w-max items-center gap-12 whitespace-nowrap">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((label, i) => (
              <span
                key={`${label}-${i}`}
                className="inline-flex items-center gap-12 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#4A3D34]"
              >
                <span>{label}</span>
                <Plus className="h-3.5 w-3.5 stroke-[1.6] text-[#9E8677]" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </main>

      {/* 13. Soft Warm Cream Multi-Column Editorial Footer (exact Clairamor structure) */}
      <footer className="bg-[#F4F2F0] text-[#4A3D34]">
        <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-12 sm:px-8 sm:pb-12 lg:px-10 lg:pt-16">
          <div className="grid grid-cols-1 gap-0 md:grid-cols-3 md:gap-x-8 md:gap-y-10 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="border-b border-[#D8D1CB] pb-7 md:col-span-3 md:border-b-0 md:pb-0 lg:col-span-3">
              <img
                src={BRAND.logo}
                alt="Nawal Flowers Since 1989"
                className="h-[52px] w-auto object-contain"
              />
              <p className="mt-4 max-w-[260px] text-[12px] leading-[1.68] text-[#595B5A]">
                Founded and managed by {BRAND.founder} with a deeply-rooted passion for
                flowers and chocolates since 1989.
              </p>
            </div>

            {/* Links Column 1 */}
            <FooterAccordion
              title="Nawal Flowers"
              headingClassName="font-sans text-[12px] font-semibold tracking-[0.04em] md:text-[11.5px]"
              className="lg:col-span-2"
            >
              <ul className="space-y-2.5 text-[12.5px] text-[#595B5A] md:mt-3.5 md:space-y-2 md:text-[12px]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenAbout}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34]"
                  >
                    Our Story
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGallery('flowers')}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34]"
                  >
                    Artistic Flowers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGallery('chocolates')}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34]"
                  >
                    Exquisite Chocolates
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGallery('food')}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34]"
                  >
                    Sensual Food
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGallery('all')}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34]"
                  >
                    Full Archive
                  </button>
                </li>
              </ul>
            </FooterAccordion>

            {/* Links Column 2 */}
            <FooterAccordion
              title="Collections"
              headingClassName="font-sans text-[12px] font-semibold tracking-[0.04em] md:text-[11.5px]"
              className="lg:col-span-2"
            >
              <ul className="space-y-2.5 text-[12.5px] text-[#595B5A] md:mt-3.5 md:space-y-2 md:text-[12px]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGallery('homedecor')}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34]"
                  >
                    Home Decor
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGallery('gifts')}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34]"
                  >
                    Gifts &amp; Giveaways
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenGallery('events')}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34]"
                  >
                    Event Design
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenEnquiry}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34]"
                  >
                    Enquiry List ({totalEnquiryCount})
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenContact()}
                    className="cursor-pointer transition-colors hover:text-[#4A3D34]"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </FooterAccordion>

            {/* Contact Column */}
            <FooterAccordion
              title="Visit Us"
              headingClassName="font-sans text-[12px] font-semibold tracking-[0.04em] md:text-[11.5px]"
              className="lg:col-span-2"
            >
              <ul className="space-y-2 text-[12.5px] text-[#595B5A] md:mt-3.5 md:text-[12px]">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9E8677]" />
                  <span>
                    {BRAND.contact.poBox}
                    <br />
                    {BRAND.contact.cityCountry}
                    <br />
                    {BRAND.contact.addressLine1}
                    <br />
                    {BRAND.contact.addressLine2}
                  </span>
                </li>
                <li className="flex items-center gap-2 pt-1">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#9E8677]" />
                  <a href={BRAND.contact.telHref} className="hover:text-[#4A3D34]">
                    {BRAND.contact.tel}
                  </a>
                </li>
                <li className="pl-5 text-[11.5px] text-[#838584]">
                  Fax: {BRAND.contact.fax}
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#9E8677]" />
                  <a
                    href={BRAND.contact.emailHref}
                    className="break-all hover:text-[#4A3D34]"
                  >
                    {BRAND.contact.email}
                  </a>
                </li>
              </ul>
            </FooterAccordion>

            {/* Newsletter / Enquiry Input Column (exact sharp box + arrow button) */}
            <div className="pt-7 md:col-span-3 md:pt-0 lg:col-span-3">
              <h3 className="font-clairamor text-[20px] uppercase tracking-[0.06em] text-[#4A3D34]">
                Stay Inspired.
              </h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-[#595B5A]">
                Send your email to enquire about custom arrangements, chocolates, or
                upcoming events.
              </p>
              <form onSubmit={handleFooterSubmit} className="mt-4 flex">
                <input
                  type="email"
                  required
                  value={footerEmail}
                  onChange={(e) => setFooterEmail(e.target.value)}
                  placeholder="Email Address"
                  aria-label="Email address"
                  className="h-[42px] min-w-0 flex-1 rounded-none border border-[#4A3D34]/40 bg-transparent px-3.5 text-[12px] text-[#4A3D34] placeholder:text-[#838584] focus:border-[#4A3D34] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send email enquiry"
                  className="flex h-[42px] w-[42px] shrink-0 cursor-pointer items-center justify-center rounded-none bg-[#4A3D34] text-white transition-colors hover:bg-[#5A4A40]"
                >
                  <ArrowRight className="h-4 w-4 stroke-[1.5]" />
                </button>
              </form>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#DDD7D2] pt-6 text-[10.5px] uppercase tracking-[0.1em] text-[#838584] sm:flex-row sm:items-center md:mt-12">
            <p>{BRAND.copyright}</p>
            <p>{BRAND.contact.cityCountry}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
