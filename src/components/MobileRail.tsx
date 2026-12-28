import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface MobileRailProps {
  label: string;
  children: React.ReactNode;
  trackClassName: string;
  arrowsVisibilityClass?: string;
  variant?: 'solid' | 'outline';
  arrowsClassName?: string;
}

export function MobileRail({
  label,
  children,
  trackClassName,
  arrowsVisibilityClass = 'md:hidden',
  variant = 'outline',
  arrowsClassName = 'mt-5',
}: MobileRailProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [thumbWidth, setThumbWidth] = useState(32);
  const [progress, setProgress] = useState(0);

  const updateScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 2) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      setThumbWidth(100);
      setProgress(0);
      return;
    }
    const ratio = Math.max(20, Math.min(82, (el.clientWidth / el.scrollWidth) * 100));
    setThumbWidth(ratio);
    setProgress((el.scrollLeft / maxScroll) * (100 - ratio));
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < maxScroll - 4);
  };

  useEffect(() => {
    updateScroll();
    const timer = window.setTimeout(updateScroll, 150);
    window.addEventListener('resize', updateScroll);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(220, Math.round(el.clientWidth * 0.78));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const buttonClasses = (enabled: boolean) => {
    const base =
      'flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A3D34]';
    if (variant === 'solid') {
      return `${base} ${
        enabled
          ? 'cursor-pointer bg-[#4A3D34] text-white shadow-[0_6px_16px_-8px_rgba(74,61,52,0.5)] hover:bg-[#5A4A40] active:scale-95'
          : 'cursor-not-allowed bg-[#D5CEC8] text-white/80'
      }`;
    }
    return `${base} border ${
      enabled
        ? 'cursor-pointer border-[#A4978F] bg-white text-[#4A3D34] hover:border-[#4A3D34] hover:bg-[#F4F2F0] active:scale-95'
        : 'cursor-not-allowed border-[#E5E0DC] bg-white text-[#C2BAB3]'
    }`;
  };

  return (
    <div>
      <div
        ref={scrollRef}
        onScroll={updateScroll}
        className={trackClassName}
      >
        {children}
      </div>

      {/* Mobile-only navigation arrows + subtle scroll progress hairline */}
      <div
        className={`flex items-center justify-between gap-4 ${arrowsClassName} ${arrowsVisibilityClass}`}
      >
        <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-[#E5E0DC]">
          <div
            className="absolute top-0 left-0 h-full rounded-full bg-[#4A3D34] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              width: `${thumbWidth}%`,
              transform: `translateX(${(progress / Math.max(thumbWidth, 1)) * 100}%)`,
            }}
          />
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            disabled={!canScrollLeft}
            aria-label={`Scroll ${label} left`}
            className={buttonClasses(canScrollLeft)}
          >
            <ChevronLeft className="h-4 w-4 stroke-[1.75]" />
          </button>
          <button
            type="button"
            onClick={() => scrollByStep(1)}
            disabled={!canScrollRight}
            aria-label={`Scroll ${label} right`}
            className={buttonClasses(canScrollRight)}
          >
            <ChevronRight className="h-4 w-4 stroke-[1.75]" />
          </button>
        </div>
      </div>
    </div>
  );
}
