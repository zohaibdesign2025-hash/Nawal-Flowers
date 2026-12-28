import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

interface FooterAccordionProps {
  title: string;
  children: React.ReactNode;
  theme?: 'light' | 'dark';
  headingClassName?: string;
  className?: string;
  defaultOpen?: boolean;
}

/**
 * Collapsible accordion with + / − icons on mobile (< md).
 * Renders always expanded with no toggle button on tablet/desktop (md+).
 */
export function FooterAccordion({
  title,
  children,
  theme = 'light',
  headingClassName = 'font-sans text-[12.5px] font-semibold',
  className = '',
  defaultOpen = false,
}: FooterAccordionProps) {
  const [open, setOpen] = useState(defaultOpen);

  const borderColor =
    theme === 'dark' ? 'border-white/15' : 'border-[#D8D1CB]';
  const headingColor =
    theme === 'dark' ? 'text-white' : 'text-[#4A3D34]';
  const iconColor =
    theme === 'dark' ? 'text-white/85' : 'text-[#5A4A40]';

  return (
    <div className={`border-b ${borderColor} md:border-b-0 ${className}`}>
      {/* Mobile toggle header */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left md:hidden ${headingColor}`}
      >
        <span className={headingClassName}>{title}</span>
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center transition-colors ${iconColor}`}
          aria-hidden="true"
        >
          {open ? (
            <Minus className="h-4 w-4 stroke-[1.75]" />
          ) : (
            <Plus className="h-4 w-4 stroke-[1.75]" />
          )}
        </span>
      </button>

      {/* Desktop static heading */}
      <h3 className={`hidden md:block ${headingClassName} ${headingColor}`}>
        {title}
      </h3>

      {/* Mobile animated collapse panel; always visible on md+ */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:block md:grid-rows-[1fr] md:opacity-100 ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden md:overflow-visible">
          <div className="pb-5 md:pb-0">{children}</div>
        </div>
      </div>
    </div>
  );
}
