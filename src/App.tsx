import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Menu,
  ShoppingBag,
  X,
} from 'lucide-react';
import { CollectionCarousel } from './components/CollectionCarousel';
import { FooterAccordion } from './components/FooterAccordion';
import { MobileRail } from './components/MobileRail';
import { OptionTwoHome } from './components/OptionTwoHome';
import { OptionThreeHome } from './components/OptionThreeHome';
import { OptionFourHome } from './components/OptionFourHome';
import { Reveal } from './components/Reveal';
import {
  AboutModal,
  ContactModal,
  EnquiryDrawer,
  GalleryModal,
  ItemModal,
  type EnquiryLine,
} from './components/Overlays';
import {
  BRAND,
  CATEGORIES,
  CHOCOLATE_ITEMS,
  DECOR_ITEMS,
  FLOWER_ITEMS,
  FOOD_ITEMS,
  MILESTONES,
  QUOTE_SLIDES,
  SECONDARY_COLLECTION_ITEMS,
  type CategoryId,
  type ProductItem,
} from './data/nawalContent';

const FOUR_PACKAGE_CARDS: { id: CategoryId; label: string; image: string }[] = [
  { id: 'flowers', label: 'Artistic Flowers', image: '/assets/nawal/flower_08.jpg' },
  { id: 'chocolates', label: 'Exquisite Chocolates', image: '/assets/nawal/chocolate_01.jpg' },
  { id: 'gifts', label: 'Gifts & Giveaways', image: '/assets/nawal/flower_10.jpg' },
  { id: 'homedecor', label: 'Home Decor', image: '/assets/nawal/decor_01.jpg' },
];

const STORY_ARROW_LINKS: { id: CategoryId; label: string; icon: string }[] = [
  { id: 'flowers', label: 'Artistic Flowers', icon: '/assets/nawal/banner01.png' },
  { id: 'chocolates', label: 'Exquisite Chocolates', icon: '/assets/nawal/banner02.png' },
  { id: 'gifts', label: 'Gifts & Giveaways', icon: '/assets/nawal/banner03.png' },
  { id: 'homedecor', label: 'Home Decor', icon: '/assets/nawal/banner04.png' },
];

export default function App() {
  const [designOption, setDesignOption] = useState<'option1' | 'option2' | 'option3' | 'option4'>('option4');
  const [activeHero, setActiveHero] = useState(0);
  const [activeQuote, setActiveQuote] = useState(0);
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState(0);
  const [secondaryFilter, setSecondaryFilter] = useState<'all' | 'chocolates' | 'homedecor' | 'food'>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive modals & drawers
  const [selectedItem, setSelectedItem] = useState<ProductItem | null>(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryCategory, setGalleryCategory] = useState<CategoryId | 'all'>('all');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryLines, setEnquiryLines] = useState<EnquiryLine[]>([]);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');
  const [contactEmailPrefill, setContactEmailPrefill] = useState('');
  const [footerEmail, setFooterEmail] = useState('');
  const [aboutOpen, setAboutOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const eventSectionRef = useRef<HTMLElement>(null);
  const eventBgRef = useRef<HTMLImageElement>(null);

  // Gentle auto-rotation for the original 2-slide hero banner
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveHero((prev) => (prev + 1) % BRAND.heroSlides.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, []);

  // Subtle header elevation + smooth scroll-linked Event banner parallax (GPU only)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const updateOnScroll = () => {
      setHeaderScrolled(window.scrollY > 36);

      if (!prefersReduced && eventSectionRef.current && eventBgRef.current) {
        const rect = eventSectionRef.current.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const progress = (rect.top + rect.height / 2 - vh / 2) / (vh + rect.height);
        const offset = Math.max(-16, Math.min(16, progress * -32));
        eventBgRef.current.style.transform = `translate3d(0, ${offset}px, 0) scale(1.05)`;
      }
    };

    const handleScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [designOption]);

  const totalEnquiryCount = enquiryLines.reduce((sum, l) => sum + l.quantity, 0);

  const openGallery = (cat: CategoryId | 'all') => {
    setGalleryCategory(cat);
    setGalleryOpen(true);
    setMobileMenuOpen(false);
  };

  const openContact = (subject = '', prefillEmail = '') => {
    setContactSubject(subject);
    setContactEmailPrefill(prefillEmail);
    setContactOpen(true);
    setMobileMenuOpen(false);
  };

  const handleAddToEnquiry = (item: ProductItem) => {
    setEnquiryLines((prev) => {
      const existing = prev.find((l) => l.item.id === item.id);
      if (existing) {
        return prev.map((l) =>
          l.item.id === item.id ? { ...l, quantity: l.quantity + 1 } : l
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    setEnquiryOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setEnquiryLines((prev) =>
      prev
        .map((l) => (l.item.id === id ? { ...l, quantity: l.quantity + delta } : l))
        .filter((l) => l.quantity > 0)
    );
  };

  const handleRemoveLine = (id: string) => {
    setEnquiryLines((prev) => prev.filter((l) => l.item.id !== id));
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const secondaryItems =
    secondaryFilter === 'all'
      ? SECONDARY_COLLECTION_ITEMS
      : secondaryFilter === 'chocolates'
      ? CHOCOLATE_ITEMS
      : secondaryFilter === 'homedecor'
      ? DECOR_ITEMS
      : FOOD_ITEMS;

  const currentHero = BRAND.heroSlides[activeHero];
  const currentQuote = QUOTE_SLIDES[activeQuote];

  const handleFooterEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openContact('', footerEmail.trim());
    setFooterEmail('');
  };

  const switchOption = (next: 'option1' | 'option2' | 'option3' | 'option4') => {
    setDesignOption(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-white text-[#595B5A]">
      <div key={designOption} className="animate-option-enter">
      {designOption === 'option4' ? (
        <OptionFourHome
          totalEnquiryCount={totalEnquiryCount}
          onSelectItem={setSelectedItem}
          onAddToEnquiry={handleAddToEnquiry}
          onOpenGallery={openGallery}
          onOpenEnquiry={() => setEnquiryOpen(true)}
          onOpenContact={openContact}
          onOpenAbout={() => setAboutOpen(true)}
        />
      ) : designOption === 'option3' ? (
        <OptionThreeHome
          totalEnquiryCount={totalEnquiryCount}
          onSelectItem={setSelectedItem}
          onOpenGallery={openGallery}
          onOpenEnquiry={() => setEnquiryOpen(true)}
          onOpenContact={openContact}
          onOpenAbout={() => setAboutOpen(true)}
        />
      ) : designOption === 'option2' ? (
        <OptionTwoHome
          totalEnquiryCount={totalEnquiryCount}
          onSelectItem={setSelectedItem}
          onOpenGallery={openGallery}
          onOpenEnquiry={() => setEnquiryOpen(true)}
          onOpenContact={openContact}
          onOpenAbout={() => setAboutOpen(true)}
        />
      ) : (
        <>
      {/* 1. Slim Top Announcement Bar — exact match to reference */}
      <div className="bg-[#5A4A40] text-white">
        <div className="mx-auto flex min-h-[34px] max-w-[1440px] items-center justify-center px-3 py-1">
          <button
            type="button"
            onClick={() => openContact()}
            className="inline-flex max-w-full cursor-pointer items-center gap-1.5 text-center text-[11px] font-normal leading-tight tracking-[0.03em] text-white/95 transition-opacity hover:opacity-80 sm:whitespace-nowrap"
          >
            <span className="truncate">Manama, Kingdom of Bahrain — Since 1989</span>
            <ArrowRight className="h-3 w-3 shrink-0 stroke-[1.6]" />
          </button>
        </div>
      </div>

      {/* 2. Symmetric Editorial Header — centered original Nawal logo */}
      <header
        className={`sticky top-0 z-40 border-b bg-white/95 backdrop-blur-sm transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          headerScrolled
            ? 'border-[#DDD7D2] shadow-[0_6px_24px_-16px_rgba(74,61,52,0.28)]'
            : 'border-[#EFECE8]'
        }`}
      >
        <div className="mx-auto grid h-[68px] max-w-[1440px] grid-cols-3 items-center px-5 sm:h-[74px] sm:px-8 lg:px-10">
          {/* Left Navigation */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#5A4A40] lg:hidden"
            >
              <Menu className="h-5 w-5 stroke-[1.5]" />
            </button>

            <nav
              aria-label="Primary collections"
              className="hidden items-center gap-6 lg:flex"
            >
              <button
                type="button"
                onClick={() => scrollToSection('artistic-flowers')}
                className="nawal-nav-link cursor-pointer whitespace-nowrap text-[12px] font-normal text-[#595B5A] transition-colors duration-300 hover:text-[#4A3D34]"
              >
                Artistic Flowers
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('exquisite-chocolates')}
                className="nawal-nav-link cursor-pointer whitespace-nowrap text-[12px] font-normal text-[#595B5A] transition-colors duration-300 hover:text-[#4A3D34]"
              >
                Chocolates
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('event-design')}
                className="nawal-nav-link cursor-pointer whitespace-nowrap text-[12px] font-normal text-[#595B5A] transition-colors duration-300 hover:text-[#4A3D34]"
              >
                Event Design
              </button>
            </nav>
          </div>

          {/* Center Original Brand Logo */}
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
                className="h-[46px] w-auto object-contain sm:h-[52px]"
              />
            </a>
          </div>

          {/* Right Navigation & Enquiry Bag */}
          <div className="flex items-center justify-end gap-5 sm:gap-6">
            <button
              type="button"
              onClick={() => setAboutOpen(true)}
              className="nawal-nav-link hidden cursor-pointer whitespace-nowrap text-[12px] font-normal text-[#595B5A] transition-colors duration-300 hover:text-[#4A3D34] lg:inline-block"
            >
              About us
            </button>
            <button
              type="button"
              onClick={() => openGallery('all')}
              className="nawal-nav-link hidden cursor-pointer whitespace-nowrap text-[12px] font-normal text-[#595B5A] transition-colors duration-300 hover:text-[#4A3D34] lg:inline-block"
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => openContact()}
              className="nawal-nav-link hidden cursor-pointer whitespace-nowrap text-[12px] font-normal text-[#595B5A] transition-colors duration-300 hover:text-[#4A3D34] sm:inline-block"
            >
              Contact us
            </button>
            <button
              type="button"
              onClick={() => setEnquiryOpen(true)}
              aria-label={`Open enquiry list (${totalEnquiryCount} items)`}
              className="relative flex h-10 w-10 cursor-pointer items-center justify-center text-[#5A4A40] transition-opacity hover:opacity-75"
            >
              <ShoppingBag className="h-[19px] w-[19px] stroke-[1.4]" />
              {totalEnquiryCount > 0 && (
                <span className="absolute top-1.5 right-1 flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-[#5A4A40] px-1 text-[9px] font-medium tabular-nums text-white">
                  {totalEnquiryCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="animate-backdrop-in fixed inset-0 z-50 bg-[#3A312B]/45 lg:hidden"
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
                className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#5A4A40]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-6 flex flex-col divide-y divide-[#F4F2F0]">
              <button
                type="button"
                onClick={() => scrollToSection('artistic-flowers')}
                className="cursor-pointer py-3.5 text-left font-serif text-[22px] text-[#4A3D34]"
              >
                Artistic Flowers
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('exquisite-chocolates')}
                className="cursor-pointer py-3.5 text-left font-serif text-[22px] text-[#4A3D34]"
              >
                Exquisite Chocolates
              </button>
              <button
                type="button"
                onClick={() => openGallery('food')}
                className="cursor-pointer py-3.5 text-left font-serif text-[22px] text-[#4A3D34]"
              >
                Sensual Food
              </button>
              <button
                type="button"
                onClick={() => openGallery('homedecor')}
                className="cursor-pointer py-3.5 text-left font-serif text-[22px] text-[#4A3D34]"
              >
                Home Decor
              </button>
              <button
                type="button"
                onClick={() => openGallery('gifts')}
                className="cursor-pointer py-3.5 text-left font-serif text-[22px] text-[#4A3D34]"
              >
                Gifts & Giveaways
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('event-design')}
                className="cursor-pointer py-3.5 text-left font-serif text-[22px] text-[#4A3D34]"
              >
                Event Management & Design
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAboutOpen(true);
                }}
                className="cursor-pointer py-3.5 text-left font-serif text-[22px] text-[#4A3D34]"
              >
                About us
              </button>
              <button
                type="button"
                onClick={() => openContact()}
                className="cursor-pointer py-3.5 text-left font-serif text-[22px] text-[#4A3D34]"
              >
                Contact us
              </button>
            </nav>
          </div>
        </div>
      )}

      <main>
        {/* 3. Rounded Full-Width Hero Campaign Banner */}
        <section className="mx-auto max-w-[1440px] px-4 pt-3 sm:px-6 lg:px-8">
          <div className="relative h-[420px] w-full overflow-hidden rounded-[14px] bg-[#E8E3DE] sm:h-[520px] lg:h-[600px]">
            {BRAND.heroSlides.map((slide, idx) => (
              <img
                key={`${slide.id}-${idx === activeHero ? 'active' : 'idle'}`}
                src={slide.image}
                alt={slide.alt}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  slide.positionClass
                } ${idx === activeHero ? 'hero-ken-burns opacity-100' : 'opacity-0'}`}
              />
            ))}

            {/* Contrast scrim for crisp bottom-left serif legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#2F2621]/72 via-[#2F2621]/28 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2F2621]/45 via-transparent to-transparent" />

            <div className="relative z-10 flex h-full flex-col justify-end p-7 sm:p-11 lg:p-14">
              <div key={currentHero.id} className="animate-hero-copy max-w-[540px]">
                <h1 className="font-serif text-[40px] font-light leading-[1.06] tracking-[-0.015em] text-white sm:text-[54px] lg:text-[64px]">
                  {currentHero.title}
                </h1>
                <p className="mt-3 max-w-[440px] text-[14px] font-light leading-relaxed text-white/90 sm:text-[15px]">
                  {currentHero.subtitle}
                </p>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection(currentHero.targetSection)}
                    className="h-10 cursor-pointer whitespace-nowrap rounded-[4px] bg-white px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-[#5A4A40] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#F4F2F0] active:translate-y-0"
                  >
                    {currentHero.ctaLabel}
                  </button>

                  {/* Inline on mobile so indicator bars never overlap the button */}
                  <div className="flex items-center gap-2 sm:hidden">
                    {BRAND.heroSlides.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setActiveHero(idx)}
                        aria-label={`Show slide ${idx + 1}`}
                        className={`h-[3px] cursor-pointer rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          idx === activeHero
                            ? 'w-7 bg-[#EB8A7C]'
                            : 'w-4 bg-white/60 hover:bg-white'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Subtle 2-slide indicator using original #EB8A7C active color (tablet/desktop) */}
              <div className="absolute right-11 bottom-11 hidden items-center gap-2 sm:flex">
                {BRAND.heroSlides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveHero(idx)}
                    aria-label={`Show slide ${idx + 1}`}
                    className={`h-[3px] cursor-pointer rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      idx === activeHero
                        ? 'w-9 bg-[#EB8A7C]'
                        : 'w-5 bg-white/60 hover:bg-white'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Primary Horizontal Carousel — Artistic Flowers */}
        <CollectionCarousel
          id="artistic-flowers"
          title="Artistic Flowers"
          items={FLOWER_ITEMS.slice(0, 10)}
          actionLabel="View all 20 arrangements"
          onAction={() => openGallery('flowers')}
          onSelectItem={setSelectedItem}
          onAddToEnquiry={handleAddToEnquiry}
        />

        {/* 5. Soft Tinted Rounded Container — The Signature Four */}
        <section
          id="signature-collections"
          className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 md:py-12 lg:px-8"
        >
          <Reveal variant="up">
            <div className="rounded-[16px] bg-[#F4F2F0] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
              <div className="mb-8 max-w-[680px]">
                <h2 className="font-serif text-[34px] font-light leading-tight text-[#5A4A40] sm:text-[42px]">
                  The complete collection
                </h2>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#595B5A]">
                  Designing flower arrangements is an unlimited world. Each creation is
                  hand-crafted and individually styled since 1989.{' '}
                  <button
                    type="button"
                    onClick={() => openGallery('all')}
                    className="cursor-pointer underline decoration-[#A4978F] underline-offset-4 transition-colors duration-300 hover:text-[#4A3D34]"
                  >
                    Explore all.
                  </button>
                </p>
              </div>

              {/* Mobile horizontal scroll rail with arrows; desktop retains 4 flush edge-to-edge hover-expand tiles */}
              <MobileRail
                label="collections"
                variant="solid"
                arrowsVisibilityClass="lg:hidden"
                trackClassName="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 lg:h-[430px] lg:gap-0 lg:overflow-hidden lg:rounded-[6px] lg:pb-0 xl:h-[460px]"
              >
                {FOUR_PACKAGE_CARDS.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => openGallery(card.id)}
                    className="group relative aspect-[3/4] w-[72vw] max-w-[280px] shrink-0 cursor-pointer snap-start overflow-hidden rounded-[6px] bg-[#E5E0DC] text-left transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white sm:w-[44vw] sm:max-w-[320px] lg:aspect-auto lg:h-full lg:w-auto lg:max-w-none lg:flex-1 lg:shrink lg:rounded-none lg:hover:flex-[1.75] lg:focus-visible:flex-[1.75]"
                  >
                    <img
                      src={card.image}
                      alt={card.label}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2F2621]/75 via-[#2F2621]/15 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                    <span className="absolute bottom-4 left-4 right-4 font-serif text-[21px] font-light leading-tight text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 sm:bottom-5 sm:left-5 sm:text-[26px] lg:text-[23px] xl:text-[26px]">
                      {card.label}
                    </span>
                  </button>
                ))}
              </MobileRail>
            </div>
          </Reveal>
        </section>

        {/* 6. Editorial Split — Heritage Copy & Circular Original Banners + Nawal Packaging Photo */}
        <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 md:py-20 lg:px-10">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Editorial Column */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <Reveal variant="up">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9E8677]">
                    {BRAND.founder} · {BRAND.since}
                  </p>
                  <p className="mt-5 max-w-[500px] font-serif text-[23px] font-light leading-[1.45] text-[#4A3D34] sm:text-[26px]">
                    Founded and managed by Nawal Al Sabbagh with a deeply-rooted passion
                    for flowers and chocolates. Hand-crafted arrangements, French
                    truffles, gifts, and home decor sourced from around the world.
                  </p>
                </div>
              </Reveal>

              {/* Hairline-divided category rows with original hexagon banner icons */}
              <div className="mt-10 divide-y divide-[#DDD7D2] border-y border-[#DDD7D2]">
                {STORY_ARROW_LINKS.map((row, idx) => (
                  <Reveal key={row.id} variant="up" delay={idx * 75}>
                    <button
                      type="button"
                      onClick={() => openGallery(row.id)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-3 py-4 text-left transition-colors duration-300 hover:bg-[#FAF9F8] sm:gap-4 sm:py-5"
                    >
                      <span className="min-w-0 font-serif text-[22px] font-light leading-tight text-[#5A4A40] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:text-[#9E8677] sm:text-[34px]">
                        {row.label}
                      </span>
                      <div className="flex shrink-0 items-center gap-3 sm:gap-7">
                        <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-[#E8E3DE] bg-white p-0.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 sm:h-14 sm:w-14">
                          <img
                            src={row.icon}
                            alt=""
                            aria-hidden="true"
                            className="h-full w-full object-contain"
                          />
                        </span>
                        <span className="inline-flex items-center text-[#A4978F] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 group-hover:text-[#5A4A40]">
                          <span className="h-px w-5 bg-current transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-8 sm:w-14 sm:group-hover:w-20" />
                          <ArrowRight className="-ml-1 h-3.5 w-3.5 stroke-[1.2]" />
                        </span>
                      </div>
                    </button>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Right Tall Rounded Feature Photo — authentic Nawal Since 1989 gift bags & boxes */}
            <Reveal variant="scale" delay={120} className="lg:col-span-6">
              <div className="group h-full min-h-[380px] overflow-hidden rounded-[16px] bg-[#F4F2F0] lg:min-h-[560px]">
                <img
                  src={BRAND.storyFeatureImage}
                  alt={BRAND.storyFeatureAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* 7. Full-Width Rounded Pill Action Bar */}
        <section className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6 lg:px-8">
          <Reveal variant="up">
            <button
              type="button"
              onClick={() => openGallery('all')}
              className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-full bg-[#F4F2F0] px-6 py-4 text-left transition-colors duration-300 hover:bg-[#ECE8E4] sm:gap-10 sm:px-12 sm:py-6"
            >
              <span className="font-serif text-[22px] font-light leading-tight text-[#5A4A40] sm:shrink-0 sm:whitespace-nowrap sm:text-[34px]">
                Explore our world. <em className="italic">View all.</em>
              </span>
              <span className="hidden flex-1 items-center sm:flex">
                <span className="h-px flex-1 bg-[#A4978F] transition-colors duration-300 group-hover:bg-[#5A4A40]" />
                <ArrowRight className="-ml-1 h-3.5 w-3.5 shrink-0 stroke-[1.2] text-[#A4978F] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 group-hover:text-[#5A4A40]" />
              </span>
              <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-[#5A4A40] transition-transform duration-300 group-hover:translate-x-1 sm:hidden" />
            </button>
          </Reveal>
        </section>

        {/* 8. Second Horizontal Carousel — Exquisite Chocolates, Home Decor & Sensual Food */}
        <CollectionCarousel
          id="exquisite-chocolates"
          title="Chocolates & Living"
          items={secondaryItems}
          onSelectItem={setSelectedItem}
          onAddToEnquiry={handleAddToEnquiry}
          headerRight={
            <div className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-[#F4F2F0] p-1">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'chocolates', label: 'Chocolates' },
                  { id: 'homedecor', label: 'Home Decor' },
                  { id: 'food', label: 'Sensual Food' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSecondaryFilter(tab.id)}
                  className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                    secondaryFilter === tab.id
                      ? 'bg-white text-[#4A3D34] shadow-xs'
                      : 'text-[#838584] hover:text-[#4A3D34]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          }
        />

        {/* 9. Centered Quote Carousel + Original Milestones Row */}
        <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-24 lg:px-10">
          <Reveal variant="up">
            <div className="mx-auto w-full max-w-[1360px] text-center">
              <p
                key={`kicker-${activeQuote}`}
                className="animate-quote-in text-[11px] font-medium uppercase tracking-[0.18em] text-[#9E8677]"
              >
                {currentQuote.kicker}
              </p>

              <div className="mt-7 flex flex-col items-center gap-6 sm:flex-row sm:justify-between sm:gap-10 lg:gap-16">
                <button
                  type="button"
                  onClick={() =>
                    setActiveQuote(
                      (prev) => (prev - 1 + QUOTE_SLIDES.length) % QUOTE_SLIDES.length
                    )
                  }
                  aria-label="Previous quote"
                  className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#CFC7C0] text-[#5A4A40] transition-all duration-300 hover:scale-105 hover:border-[#5A4A40] hover:bg-[#F4F2F0] active:scale-95 sm:flex sm:h-14 sm:w-14"
                >
                  <ArrowLeft className="h-4 w-4 stroke-[1.3] sm:h-5 sm:w-5" />
                </button>

                <blockquote
                  key={`quote-${activeQuote}`}
                  className="animate-quote-in min-h-[96px] w-full max-w-[920px] flex-1 sm:min-h-[108px]"
                >
                  <p className="font-serif text-[23px] font-light leading-[1.34] text-[#4A3D34] sm:text-[34px] lg:text-[40px]">
                    {currentQuote.quote}
                  </p>
                  <footer className="mt-4 text-[12px] tracking-[0.08em] text-[#838584]">
                    {currentQuote.attribution}
                  </footer>
                </blockquote>

                <button
                  type="button"
                  onClick={() =>
                    setActiveQuote((prev) => (prev + 1) % QUOTE_SLIDES.length)
                  }
                  aria-label="Next quote"
                  className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#CFC7C0] text-[#5A4A40] transition-all duration-300 hover:scale-105 hover:border-[#5A4A40] hover:bg-[#F4F2F0] active:scale-95 sm:flex sm:h-14 sm:w-14"
                >
                  <ArrowRight className="h-4 w-4 stroke-[1.3] sm:h-5 sm:w-5" />
                </button>

                {/* Mobile-only centered arrow pair for full-width quote readability */}
                <div className="flex items-center justify-center gap-4 sm:hidden">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveQuote(
                        (prev) => (prev - 1 + QUOTE_SLIDES.length) % QUOTE_SLIDES.length
                      )
                    }
                    aria-label="Previous quote"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#CFC7C0] text-[#5A4A40] transition-all duration-300 active:scale-95"
                  >
                    <ArrowLeft className="h-4 w-4 stroke-[1.3]" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveQuote((prev) => (prev + 1) % QUOTE_SLIDES.length)
                    }
                    aria-label="Next quote"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#CFC7C0] text-[#5A4A40] transition-all duration-300 active:scale-95"
                  >
                    <ArrowRight className="h-4 w-4 stroke-[1.3]" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 5 Original Milestones Strip (mirroring reference 5-column logo strip) */}
          <div className="mt-16 grid grid-cols-2 items-center gap-6 pt-4 sm:grid-cols-3 lg:mt-20 lg:grid-cols-5">
            {MILESTONES.map((m, idx) => {
              const isActive = idx === activeMilestoneIdx;
              return (
                <Reveal
                  key={m.year}
                  variant="fade"
                  delay={idx * 80}
                  className={idx === MILESTONES.length - 1 ? 'col-span-2 sm:col-span-1' : ''}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMilestoneIdx(idx);
                      setAboutOpen(true);
                    }}
                    className={`flex w-full cursor-pointer flex-col items-center text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 ${
                      isActive ? 'opacity-100' : 'opacity-45 hover:opacity-90'
                    }`}
                  >
                    <span className="font-serif text-[28px] font-medium tracking-[0.06em] tabular-nums text-[#4A3D34] sm:text-[32px]">
                      {m.year}
                    </span>
                    <span className="mt-1 text-[11px] uppercase tracking-[0.1em] text-[#838584]">
                      {m.label}
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 10. Centered Editorial About Statement + Full Original Collection Descriptions */}
        <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-4 sm:px-8 md:pb-24 lg:px-10">
          <Reveal variant="up">
            <div className="text-center">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9E8677]">
                Our products are created with great attention to detail.
              </p>
              <h2 className="mt-2 font-serif text-[42px] font-light leading-tight text-[#5A4A40] sm:text-[54px]">
                Nawal Flowers
              </h2>
              <p className="mx-auto mt-5 max-w-[650px] text-[14px] leading-[1.8] text-[#595B5A]">
                {CATEGORIES.flowers.tagline} {CATEGORIES.flowers.description}
              </p>
            </div>
          </Reveal>

          <Reveal variant="up" delay={90}>
            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#E8E3DE] pt-10 text-left sm:grid-cols-2 lg:grid-cols-3">
              {(
                ['chocolates', 'food', 'homedecor', 'gifts', 'events'] as CategoryId[]
              ).map((catId) => {
                const cat = CATEGORIES[catId];
                return (
                  <div key={catId} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => openGallery(catId)}
                      className="cursor-pointer self-start text-left font-serif text-[23px] font-light leading-snug text-[#4A3D34] transition-colors duration-300 hover:text-[#9E8677]"
                    >
                      {cat.title}
                    </button>
                    <p className="mt-1 font-serif text-[15px] italic text-[#9E8677]">
                      {cat.tagline}
                    </p>
                    <p className="mt-2 text-[13px] leading-[1.72] text-[#595B5A]">
                      {cat.description}
                    </p>
                  </div>
                );
              })}
              <div className="flex flex-col justify-between rounded-[12px] bg-[#F4F2F0] p-6">
                <div>
                  <p className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#9E8677]">
                    {BRAND.founder} · {BRAND.since}
                  </p>
                  <p className="mt-2.5 font-serif text-[20px] font-light italic leading-snug text-[#4A3D34]">
                    “{BRAND.founderQuote}”
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openGallery('all')}
                  className="mt-5 cursor-pointer self-start border-b border-[#A4978F] pb-0.5 text-[12px] font-normal text-[#5A4A40] transition-colors duration-300 hover:border-[#4A3D34] hover:text-[#4A3D34]"
                >
                  View complete archive (31 items)
                </button>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 11. Rounded Full-Width Event Banner with Floating Centered Ivory Card & Scroll Parallax */}
        <section
          ref={eventSectionRef}
          id="event-design"
          className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-6 md:pb-20 lg:px-8"
        >
          <Reveal variant="scale">
            <div className="relative flex min-h-[430px] w-full items-center justify-center overflow-hidden rounded-[16px] bg-[#E8E3DE] p-6 sm:min-h-[500px] sm:p-12">
              <img
                ref={eventBgRef}
                src={BRAND.eventBannerImage}
                alt={BRAND.eventBannerAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full scale-105 object-cover will-change-transform"
              />
              <div className="absolute inset-0 bg-[#2F2621]/20" />

              <Reveal variant="up" delay={140} className="relative z-10 w-full max-w-[560px]">
                <div className="rounded-[14px] bg-white/95 px-5 py-9 text-center shadow-lg backdrop-blur-sm transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 sm:px-14 sm:py-14">
                  <p className="font-serif text-[23px] font-light italic text-[#9E8677] sm:text-[30px]">
                    Event Management &amp; Design
                  </p>
                  <h2 className="mt-1 font-serif text-[30px] font-normal leading-tight text-[#4A3D34] sm:text-[38px]">
                    Above &amp; beyond
                  </h2>
                  <p className="mx-auto mt-4 max-w-[400px] text-[13px] leading-relaxed text-[#595B5A] sm:text-[14px]">
                    Regardless of the complexity, your event is carefully planned,
                    designed and set up with professionalism and specific attention to
                    every detail — corporate or private.
                  </p>
                  <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                    <button
                      type="button"
                      onClick={() => openContact('Event Management & Design')}
                      className="h-11 w-full cursor-pointer whitespace-nowrap rounded-[4px] bg-[#5A4A40] px-7 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#4A3D34] active:translate-y-0 sm:h-10 sm:w-auto"
                    >
                      Event Enquiry
                    </button>
                    <button
                      type="button"
                      onClick={() => openGallery('events')}
                      className="h-11 w-full cursor-pointer whitespace-nowrap rounded-[4px] border border-[#DDD7D2] px-6 text-[11px] font-medium uppercase tracking-[0.14em] text-[#5A4A40] transition-colors duration-300 hover:border-[#5A4A40] hover:bg-[#F4F2F0] sm:h-10 sm:w-auto"
                    >
                      Read More
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>
          </Reveal>
        </section>

        {/* 12. Hairline-Bordered Heritage Ticker Strip */}
        <div className="overflow-hidden border-y border-[#E5E0DC] bg-white py-3.5">
          <div className="animate-nawal-marquee flex w-max items-center gap-16 whitespace-nowrap">
            {[...MILESTONES, ...MILESTONES].map((m, i) => (
              <span
                key={`${m.year}-${i}`}
                className="font-serif text-[17px] font-light text-[#5A4A40]"
              >
                {m.detail}
              </span>
            ))}
          </div>
        </div>
      </main>

      {/* 13. Multi-Column Editorial Footer on original #EEEEEE surface */}
      <footer className="bg-[#EEEEEE] text-[#595B5A]">
        <div className="mx-auto max-w-[1440px] px-5 pt-10 pb-24 sm:px-8 sm:pt-14 sm:pb-10 lg:px-10">
          <div className="grid grid-cols-1 gap-0 border-t border-[#D8D1CB] md:grid-cols-4 md:gap-x-6 md:gap-y-10 md:border-t-0 lg:grid-cols-12">
            {/* Col 1 */}
            <FooterAccordion
              title="Collections"
              headingClassName="font-serif text-[20px] font-normal"
              className="lg:col-span-2"
            >
              <ul className="space-y-2.5 text-[12.5px] md:mt-4 md:text-[12px]">
                <li>
                  <button
                    type="button"
                    onClick={() => openGallery('flowers')}
                    className="cursor-pointer hover:text-[#4A3D34]"
                  >
                    Artistic Flowers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openGallery('chocolates')}
                    className="cursor-pointer hover:text-[#4A3D34]"
                  >
                    Exquisite Chocolates
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openGallery('food')}
                    className="cursor-pointer hover:text-[#4A3D34]"
                  >
                    Sensual Food
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openGallery('homedecor')}
                    className="cursor-pointer hover:text-[#4A3D34]"
                  >
                    Home Decor
                  </button>
                </li>
              </ul>
            </FooterAccordion>

            {/* Col 2 */}
            <FooterAccordion
              title="Services"
              headingClassName="font-serif text-[20px] font-normal"
              className="lg:col-span-2"
            >
              <ul className="space-y-2.5 text-[12.5px] md:mt-4 md:text-[12px]">
                <li>
                  <button
                    type="button"
                    onClick={() => openGallery('gifts')}
                    className="cursor-pointer hover:text-[#4A3D34]"
                  >
                    Gifts &amp; Giveaways
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openGallery('events')}
                    className="cursor-pointer hover:text-[#4A3D34]"
                  >
                    Event Management &amp; Design
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openGallery('all')}
                    className="cursor-pointer hover:text-[#4A3D34]"
                  >
                    Full Archive
                  </button>
                </li>
              </ul>
            </FooterAccordion>

            {/* Col 3 */}
            <FooterAccordion
              title="About"
              headingClassName="font-serif text-[20px] font-normal"
              className="lg:col-span-2"
            >
              <ul className="space-y-2.5 text-[12.5px] md:mt-4 md:text-[12px]">
                <li>
                  <button
                    type="button"
                    onClick={() => setAboutOpen(true)}
                    className="cursor-pointer hover:text-[#4A3D34]"
                  >
                    Our Story
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setAboutOpen(true)}
                    className="cursor-pointer hover:text-[#4A3D34]"
                  >
                    Milestones (1989–2015)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openContact()}
                    className="cursor-pointer hover:text-[#4A3D34]"
                  >
                    Contact us
                  </button>
                </li>
              </ul>
            </FooterAccordion>

            {/* Col 4 — Full original Bahrain address & phones */}
            <FooterAccordion
              title="Contact"
              headingClassName="font-serif text-[20px] font-normal"
              className="lg:col-span-3"
            >
              <address className="space-y-1.5 text-[12.5px] not-italic leading-relaxed md:mt-4 md:text-[12px]">
                <p>
                  {BRAND.contact.poBox}, {BRAND.contact.cityCountry}
                </p>
                <p>
                  {BRAND.contact.addressLine1}, {BRAND.contact.addressLine2}
                </p>
                <p>
                  Tel:{' '}
                  <a
                    href={BRAND.contact.telHref}
                    className="text-[#4A3D34] hover:underline"
                  >
                    {BRAND.contact.tel}
                  </a>{' '}
                  · Fax: {BRAND.contact.fax}
                </p>
                <p>
                  <a
                    href={BRAND.contact.emailHref}
                    className="break-all text-[#9E8677] hover:text-[#4A3D34] hover:underline sm:break-normal"
                  >
                    {BRAND.contact.email}
                  </a>
                </p>
              </address>
            </FooterAccordion>

            {/* Col 5 — Clean arrow enquiry field mirroring reference */}
            <div className="pt-7 md:col-span-4 md:pt-0 lg:col-span-3">
              <h3 className="font-serif text-[20px] font-normal text-[#4A3D34]">
                Send an enquiry
              </h3>
              <form
                onSubmit={handleFooterEmailSubmit}
                className="mt-3.5 flex items-center rounded-[4px] border border-[#C9C2BC] bg-transparent px-3.5 transition-colors focus-within:border-[#5A4A40] md:mt-4"
              >
                <input
                  type="email"
                  value={footerEmail}
                  onChange={(e) => setFooterEmail(e.target.value)}
                  placeholder="EMAIL"
                  aria-label="Your email for an enquiry"
                  className="h-10 w-full bg-transparent text-[11px] tracking-[0.12em] text-[#4A3D34] placeholder:text-[#838584] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Open enquiry form"
                  className="flex cursor-pointer items-center pl-2 text-[#5A4A40] transition-transform hover:translate-x-1"
                >
                  <ArrowRight className="h-4 w-4 stroke-[1.3]" />
                </button>
              </form>
              <p className="mt-2.5 text-[11px] text-[#838584]">
                Direct enquiry to {BRAND.contact.email}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#DCD6D1] pt-6 text-[11px] text-[#838584] sm:flex-row sm:items-center md:mt-14">
            <p>{BRAND.copyright}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
              <a href={BRAND.contact.telHref} className="tabular-nums hover:text-[#4A3D34]">
                {BRAND.contact.tel}
              </a>
              <a href={BRAND.contact.emailHref} className="break-all hover:text-[#4A3D34] sm:break-normal">
                {BRAND.contact.email}
              </a>
            </div>
          </div>
        </div>
      </footer>
        </>
      )}
      </div>

      {/* Minimal Floating Design Switcher */}
      <div
        role="group"
        aria-label="Design option switcher"
        className="no-scrollbar fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-40 inline-flex max-w-[calc(100vw-20px)] -translate-x-1/2 items-center gap-0.5 overflow-x-auto rounded-full border border-[#DDD7D2] bg-white/95 p-1 shadow-[0_8px_28px_-12px_rgba(74,61,52,0.35)] backdrop-blur-sm sm:bottom-4 sm:left-4 sm:translate-x-0 sm:gap-1"
      >
        {(['option1', 'option2', 'option3', 'option4'] as const).map((opt, i) => (
          <button
            key={opt}
            type="button"
            onClick={() => switchOption(opt)}
            className={`cursor-pointer whitespace-nowrap rounded-full px-2.5 py-2 text-[10.5px] font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 sm:px-3.5 sm:py-1.5 sm:text-[11px] ${
              designOption === opt
                ? 'bg-[#5A4A40] text-white'
                : 'text-[#595B5A] hover:text-[#4A3D34]'
            }`}
          >
            Option {i + 1}
          </button>
        ))}
      </div>

      {/* Interactive Modals & Drawers */}
      <ItemModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddToEnquiry={handleAddToEnquiry}
        onOpenContact={(subject) => openContact(subject)}
      />

      <GalleryModal
        open={galleryOpen}
        initialCategory={galleryCategory}
        onClose={() => setGalleryOpen(false)}
        onSelectItem={setSelectedItem}
        onOpenContact={(subject) => openContact(subject)}
      />

      <EnquiryDrawer
        open={enquiryOpen}
        lines={enquiryLines}
        onClose={() => setEnquiryOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveLine}
        onProceedToContact={(summary) => openContact(summary)}
      />

      <ContactModal
        open={contactOpen}
        initialSubject={contactSubject}
        initialEmail={contactEmailPrefill}
        onClose={() => setContactOpen(false)}
      />

      <AboutModal
        open={aboutOpen}
        onClose={() => setAboutOpen(false)}
        onOpenContact={() => openContact()}
      />
    </div>
  );
}
