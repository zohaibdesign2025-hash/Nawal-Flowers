import React, { useEffect, useRef, useState } from 'react';
import { Flower2, Plus } from 'lucide-react';
import type { ProductItem } from '../data/nawalContent';
import { Reveal } from './Reveal';

interface CollectionCarouselProps {
  id?: string;
  title: string;
  items: ProductItem[];
  onSelectItem: (item: ProductItem) => void;
  onAddToEnquiry?: (item: ProductItem) => void;
  actionLabel?: string;
  onAction?: () => void;
  headerRight?: React.ReactNode;
}

function SlimArrowIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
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

export function CollectionCarousel({
  id,
  title,
  items,
  onSelectItem,
  onAddToEnquiry,
  actionLabel,
  onAction,
  headerRight,
}: CollectionCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const firstImageRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [thumbWidth, setThumbWidth] = useState(24);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [arrowTop, setArrowTop] = useState<number | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const updateScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 2) {
      setThumbWidth(100);
      setProgress(0);
      setCanScrollLeft(false);
      setCanScrollRight(false);
    } else {
      const visibleRatio = Math.max(18, Math.min(85, (el.clientWidth / el.scrollWidth) * 100));
      setThumbWidth(visibleRatio);
      setProgress((el.scrollLeft / maxScroll) * (100 - visibleRatio));
      setCanScrollLeft(el.scrollLeft > 4);
      setCanScrollRight(el.scrollLeft < maxScroll - 4);
    }

    if (firstImageRef.current) {
      setArrowTop(Math.round(firstImageRef.current.offsetHeight / 2));
    }
  };

  useEffect(() => {
    updateScroll();
    const timer = window.setTimeout(updateScroll, 120);
    window.addEventListener('resize', updateScroll);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', updateScroll);
    };
  }, [items.length]);

  const scrollByAmount = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section id={id} className="w-full py-12 md:py-16">
      {/* Main container matching header exact column layout (max-w-[1440px] px-5 sm:px-8 lg:px-10) */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <Reveal variant="up">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 sm:mb-7">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5 sm:gap-x-6">
              <h2 className="font-serif text-[32px] font-light leading-tight tracking-[-0.01em] text-[#5A4A40] sm:text-[40px] lg:text-[46px]">
                {title}
              </h2>
              {actionLabel && onAction && (
                <button
                  type="button"
                  onClick={onAction}
                  className="cursor-pointer whitespace-nowrap border-b border-[#A4978F] pb-0.5 text-[13px] font-normal text-[#838584] transition-colors duration-300 hover:border-[#5A4A40] hover:text-[#5A4A40]"
                >
                  {actionLabel}
                </button>
              )}
            </div>

            {headerRight && (
              <div className="flex items-center gap-4">{headerRight}</div>
            )}
          </div>
        </Reveal>
      </div>

      {/* Horizontal card rail: left side strictly aligned with header container, right side bleeds flush to viewport edge */}
      <Reveal variant="up" delay={110}>
        <div className="pl-5 sm:pl-8 lg:pl-[max(2.5rem,calc((100%-1440px)/2+2.5rem))]">
          <div className="relative">
            {/* Reference Left Circular Arrow — centered vertically on image row */}
            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              disabled={!canScrollLeft}
              aria-label={`Scroll ${title} left`}
              style={arrowTop !== null ? { top: `${arrowTop}px` } : undefined}
              className={`absolute left-2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A4A40] sm:left-0 sm:h-11 sm:w-11 sm:-translate-x-1/2 ${
                arrowTop === null ? 'top-[40%]' : ''
              } ${
                canScrollLeft
                  ? 'cursor-pointer bg-[#5A4A40]/95 shadow-[0_8px_20px_-8px_rgba(74,61,52,0.45)] hover:bg-[#4A3D34] active:scale-95'
                  : 'cursor-not-allowed bg-[#B8B1AB]/55 shadow-none sm:bg-[#B8B1AB]/80'
              }`}
            >
              <SlimArrowIcon direction="left" />
            </button>

            {/* Reference Right Circular Arrow — positioned over the peeking card at the right edge */}
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              disabled={!canScrollRight}
              aria-label={`Scroll ${title} right`}
              style={arrowTop !== null ? { top: `${arrowTop}px` } : undefined}
              className={`absolute right-2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A4A40] sm:right-5 sm:h-11 sm:w-11 lg:right-6 ${
                arrowTop === null ? 'top-[40%]' : ''
              } ${
                canScrollRight
                  ? 'cursor-pointer bg-[#5A4A40]/95 shadow-[0_8px_20px_-8px_rgba(74,61,52,0.45)] hover:bg-[#4A3D34] active:scale-95'
                  : 'cursor-not-allowed bg-[#B8B1AB]/55 shadow-none sm:bg-[#B8B1AB]/80'
              }`}
            >
              <SlimArrowIcon direction="right" />
            </button>

            <div
              ref={scrollRef}
              onScroll={updateScroll}
              className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:gap-5"
            >
              {items.map((item, idx) => {
                const hasError = imgErrors[item.id];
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
                    aria-label={`View ${item.title} — ${item.subtitle}`}
                    className="group flex w-[78vw] max-w-[310px] shrink-0 cursor-pointer snap-start flex-col text-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] last:mr-5 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5A4A40] sm:w-[calc((100%-20px)/2.15)] sm:max-w-none sm:last:mr-8 md:w-[calc((100%-40px)/3.18)] lg:w-[calc((100%-60px)/4.35)] lg:max-w-[320px] lg:last:mr-10"
                  >
                    <div
                      ref={idx === 0 ? firstImageRef : undefined}
                      className="relative aspect-[4/4.35] w-full overflow-hidden rounded-[12px] bg-[#F4F2F0]"
                    >
                      {!hasError ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImgErrors((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F4F2F0] px-4 text-center text-[#9E8677]">
                          <Flower2 className="h-8 w-8 stroke-[1.2]" />
                          <span className="font-serif text-lg">{item.title}</span>
                        </div>
                      )}

                      {/* Top-left subtle original collection tag */}
                      {item.featuredTag && (
                        <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-[4px] bg-[#5A4A40]/88 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.06em] text-white backdrop-blur-[2px] transition-opacity duration-300">
                          {item.featuredTag}
                        </span>
                      )}

                      {/* Subtle warm hover tint matching reference luxury reveal */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2F2621]/55 via-[#2F2621]/10 to-transparent opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-focus-within:opacity-100" />

                      {/* Slide-up Hover Details & Quick-Action Panel (matches Go Flower hover reveal) */}
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="pointer-events-none absolute inset-x-2.5 bottom-2.5 z-10 translate-y-3 rounded-[9px] border border-white/60 bg-white/95 p-3 opacity-0 shadow-[0_12px_28px_-14px_rgba(47,38,33,0.45)] backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:p-3.5"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                          <span className="truncate text-[10px] font-medium uppercase tracking-[0.12em] text-[#9E8677]">
                            {item.categoryLabel}
                          </span>
                          <span className="shrink-0 whitespace-nowrap text-[11px] font-semibold text-[#4A3D34]">
                            Price on enquiry
                          </span>
                        </div>

                        <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-[#595B5A]">
                          {item.subtitle} · Hand-crafted since 1989.
                        </p>

                        <div className="mt-2.5 flex items-center gap-1.5 sm:gap-2">
                          {onAddToEnquiry && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onAddToEnquiry(item);
                              }}
                              className="inline-flex h-8 min-w-0 flex-1 cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-[5px] bg-[#5A4A40] px-2 text-[10.5px] font-medium uppercase tracking-[0.07em] text-white transition-all duration-200 hover:bg-[#4A3D34] active:scale-[0.97] sm:px-2.5"
                            >
                              <Plus className="h-3 w-3 shrink-0 stroke-[2]" />
                              <span className="truncate">Enquire</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectItem(item);
                            }}
                            className={`inline-flex h-8 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[5px] border border-[#DDD7D2] bg-white px-2.5 text-[10.5px] font-medium uppercase tracking-[0.07em] text-[#5A4A40] transition-colors duration-200 hover:border-[#5A4A40] hover:bg-[#F4F2F0] sm:px-3 ${
                              onAddToEnquiry ? '' : 'flex-1'
                            }`}
                          >
                            Details
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Clean resting typography below image (matches Go Flower card stack) */}
                    <div className="mt-3 flex flex-col gap-0.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5">
                      <span className="truncate font-serif text-[19px] font-normal leading-snug text-[#4A3D34] transition-colors duration-300 group-hover:text-[#9E8677]">
                        {item.title}
                      </span>
                      <div className="flex items-center justify-between gap-2 text-[12px] font-normal text-[#838584]">
                        <span className="truncate">{item.subtitle}</span>
                        <span className="shrink-0 text-[11px] text-[#9E8677] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          Enquire
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Hairline scrubber bar aligned flush with header container */}
        <div className="mx-auto mt-5 max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="relative h-[2px] w-full overflow-hidden bg-[#E5E0DC]">
            <div
              className="absolute top-0 left-0 h-full bg-[#5A4A40] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: `${thumbWidth}%`,
                transform: `translateX(${(progress / Math.max(thumbWidth, 1)) * 100}%)`,
              }}
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
