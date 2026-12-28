import React, { useState } from 'react';
import {
  Check,
  Copy,
  Flower2,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  ALL_ITEMS,
  BRAND,
  CATEGORIES,
  MILESTONES,
  type CategoryId,
  type ProductItem,
} from '../data/nawalContent';

export interface EnquiryLine {
  item: ProductItem;
  quantity: number;
}

/* -------------------------------------------------------------------------- */
/*                                 Item Modal                                 */
/* -------------------------------------------------------------------------- */

interface ItemModalProps {
  item: ProductItem | null;
  onClose: () => void;
  onAddToEnquiry: (item: ProductItem) => void;
  onOpenContact: (subject?: string) => void;
}

export function ItemModal({
  item,
  onClose,
  onAddToEnquiry,
  onOpenContact,
}: ItemModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!item) return null;
  const cat = CATEGORIES[item.category];

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-[#3A312B]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative grid w-full max-w-[820px] grid-cols-1 overflow-hidden rounded-[16px] bg-white shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close detail view"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#4A3D34] transition-colors hover:bg-[#F4F2F0]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="aspect-square w-full bg-[#F4F2F0] md:aspect-auto md:min-h-[420px]">
          {!imgFailed ? (
            <img
              src={item.image}
              alt={item.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#9E8677]">
              <Flower2 className="h-10 w-10 stroke-[1.2]" />
              <span className="font-serif text-xl">{item.title}</span>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between p-7 sm:p-9">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9E8677]">
              {item.categoryLabel}
            </p>
            <h3
              id="item-modal-title"
              className="mt-2 font-serif text-[32px] font-light leading-tight text-[#4A3D34]"
            >
              {item.title}
            </h3>
            <p className="mt-1 text-[13px] text-[#838584]">{item.subtitle}</p>
            <div className="my-5 h-px w-full bg-[#E8E3DE]" />
            <p className="text-[14px] leading-relaxed text-[#595B5A]">
              {cat.description}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                onAddToEnquiry(item);
                onClose();
              }}
              className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-[#5A4A40] px-5 text-[12px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#4A3D34]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Add to Enquiry
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenContact(`${item.categoryLabel} — ${item.title}`);
              }}
              className="flex h-11 w-full cursor-pointer items-center justify-center rounded-[4px] border border-[#DDD7D2] px-5 text-[12px] font-medium uppercase tracking-[0.12em] text-[#5A4A40] transition-colors hover:border-[#5A4A40] hover:bg-[#F4F2F0]"
            >
              Send Direct Enquiry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                           Full Gallery / Category                          */
/* -------------------------------------------------------------------------- */

interface GalleryModalProps {
  open: boolean;
  initialCategory: CategoryId | 'all';
  onClose: () => void;
  onSelectItem: (item: ProductItem) => void;
  onOpenContact: (subject?: string) => void;
}

const FILTER_TABS: { id: CategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'flowers', label: 'Artistic Flowers' },
  { id: 'chocolates', label: 'Exquisite Chocolates' },
  { id: 'food', label: 'Sensual Food' },
  { id: 'homedecor', label: 'Home Decor' },
  { id: 'gifts', label: 'Gifts & Giveaways' },
  { id: 'events', label: 'Events' },
];

export function GalleryModal({
  open,
  initialCategory,
  onClose,
  onSelectItem,
  onOpenContact,
}: GalleryModalProps) {
  const [activeTab, setActiveTab] = useState<CategoryId | 'all'>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  React.useEffect(() => {
    setActiveTab(initialCategory);
    if (!open) setSearchQuery('');
  }, [initialCategory, open]);

  if (!open) return null;

  const activeCategoryInfo = activeTab === 'all' ? null : CATEGORIES[activeTab];
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredItems = ALL_ITEMS.filter((it) => {
    const matchesTab = activeTab === 'all' || it.category === activeTab;
    if (!matchesTab) return false;
    if (!normalizedQuery) return true;
    return (
      it.title.toLowerCase().includes(normalizedQuery) ||
      it.subtitle.toLowerCase().includes(normalizedQuery) ||
      it.categoryLabel.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-[#3A312B]/55 p-3 sm:p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in flex max-h-[90vh] w-full max-w-[1160px] flex-col overflow-hidden rounded-[16px] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E8E3DE] px-6 py-5 sm:px-8">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9E8677]">
              Nawal Flowers · Since 1989
            </p>
            <h3
              id="gallery-modal-title"
              className="mt-1 font-serif text-[30px] font-light leading-tight text-[#4A3D34] sm:text-[36px]"
            >
              {activeCategoryInfo ? activeCategoryInfo.title : 'Complete Collection'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#DDD7D2] text-[#4A3D34] transition-colors hover:bg-[#F4F2F0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Category Filter Tabs & Search */}
        <div className="flex flex-col gap-3 border-b border-[#E8E3DE] bg-[#FAF9F8] px-6 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            {FILTER_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-[12px] transition-colors ${
                    active
                      ? 'bg-[#5A4A40] text-white'
                      : 'text-[#595B5A] hover:bg-[#EAE5E0] hover:text-[#4A3D34]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search collection..."
            aria-label="Search collection"
            className="h-9 w-full rounded-full border border-[#DDD7D2] bg-white px-4 text-[12px] text-[#4A3D34] placeholder:text-[#A4978F] focus:border-[#5A4A40] focus:outline-none sm:w-[220px]"
          />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-8 sm:py-6">
          {activeCategoryInfo && (
            <div className="mb-7 rounded-[12px] bg-[#F4F2F0] p-6">
              <p className="font-serif text-[22px] font-light italic text-[#5A4A40]">
                {activeCategoryInfo.tagline}
              </p>
              <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-[#595B5A]">
                {activeCategoryInfo.description}
              </p>
            </div>
          )}

          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 sm:gap-5">
              {filteredItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectItem(item);
                  }}
                  className="group flex cursor-pointer flex-col text-left"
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
                  <span className="mt-2.5 truncate font-serif text-[17px] text-[#4A3D34]">
                    {item.title}
                  </span>
                  <span className="truncate text-[12px] text-[#838584]">
                    {item.categoryLabel}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-[12px] border border-[#E8E3DE] bg-[#FAF9F8] px-6 py-16 text-center">
              <div className="mb-5 h-24 w-24 overflow-hidden rounded-full bg-white p-1 shadow-xs">
                <img
                  src={activeCategoryInfo?.coverImage ?? BRAND.logo}
                  alt={activeCategoryInfo?.title ?? BRAND.name}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              <p className="max-w-lg font-serif text-[22px] font-light text-[#4A3D34]">
                {activeCategoryInfo?.emptyNotice}
              </p>
              <button
                type="button"
                onClick={() => {
                  const title = activeCategoryInfo?.title;
                  onClose();
                  onOpenContact(title);
                }}
                className="mt-6 cursor-pointer rounded-[4px] bg-[#5A4A40] px-7 py-2.5 text-[12px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#4A3D34]"
              >
                Enquire Now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                             Enquiry Bag Drawer                             */
/* -------------------------------------------------------------------------- */

interface EnquiryDrawerProps {
  open: boolean;
  lines: EnquiryLine[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onProceedToContact: (summary: string) => void;
}

export function EnquiryDrawer({
  open,
  lines,
  onClose,
  onUpdateQty,
  onRemove,
  onProceedToContact,
}: EnquiryDrawerProps) {
  if (!open) return null;

  const summaryText = lines
    .map((l) => `${l.quantity}× ${l.item.title} (${l.item.categoryLabel})`)
    .join('\n');

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex justify-end bg-[#3A312B]/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Enquiry bag"
      onClick={onClose}
    >
      <div
        className="animate-drawer-right flex h-full w-full max-w-[420px] flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E8E3DE] px-6 py-5">
          <div>
            <h3 className="font-serif text-[26px] font-light text-[#4A3D34]">
              Your Enquiry List
            </h3>
            <p className="text-[12px] text-[#838584]">
              {lines.reduce((s, l) => s + l.quantity, 0)} item(s) selected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry drawer"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DDD7D2] text-[#4A3D34] hover:bg-[#F4F2F0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="mb-3 h-8 w-8 stroke-[1.2] text-[#A4978F]" />
              <p className="font-serif text-[22px] font-light text-[#4A3D34]">
                No selections yet
              </p>
              <p className="mt-2 max-w-[260px] text-[13px] text-[#838584]">
                Select any arrangement, chocolate box, or home decor piece to prepare an enquiry with our boutique.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#EFECE8]">
              {lines.map(({ item, quantity }) => (
                <li key={item.id} className="flex gap-4 py-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-20 w-20 shrink-0 rounded-[8px] bg-[#F4F2F0] object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-serif text-[18px] leading-tight text-[#4A3D34]">
                          {item.title}
                        </p>
                        <p className="text-[12px] text-[#838584]">
                          {item.categoryLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="cursor-pointer p-1 text-[#A4978F] hover:text-[#5A4A40]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-2 inline-flex w-fit items-center gap-3 rounded-full border border-[#DDD7D2] px-2.5 py-0.5 text-[12px] tabular-nums text-[#4A3D34]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label="Decrease quantity"
                        className="cursor-pointer p-0.5 hover:text-[#9E8677]"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span>{quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label="Increase quantity"
                        className="cursor-pointer p-0.5 hover:text-[#9E8677]"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-[#E8E3DE] bg-[#FAF9F8] px-6 py-5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onProceedToContact(summaryText);
            }}
            className="h-11 w-full cursor-pointer rounded-[4px] bg-[#5A4A40] px-5 text-[12px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#4A3D34]"
          >
            Send Enquiry
          </button>
          <a
            href={BRAND.contact.telHref}
            className="mt-3 flex h-10 w-full items-center justify-center gap-2 text-[12px] text-[#5A4A40] hover:underline"
          >
            <Phone className="h-3.5 w-3.5" />
            {BRAND.contact.tel}
          </a>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Contact Modal                                */
/* -------------------------------------------------------------------------- */

interface ContactModalProps {
  open: boolean;
  initialSubject?: string;
  initialEmail?: string;
  onClose: () => void;
}

export function ContactModal({
  open,
  initialSubject = '',
  initialEmail = '',
  onClose,
}: ContactModalProps) {
  const [name, setName] = useState('');
  const [telephone, setTelephone] = useState('');
  const [email, setEmail] = useState(initialEmail);
  const [comments, setComments] = useState(initialSubject);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  React.useEffect(() => {
    if (open) {
      setEmail((prev) => initialEmail || prev);
      setComments(initialSubject ? `Enquiry regarding:\n${initialSubject}\n\n` : '');
      setError('');
      setSubmitted(false);
      setCopied(false);
    }
  }, [open, initialSubject, initialEmail]);

  if (!open) return null;

  const formattedBody = `Name: ${name}\nTelephone: ${telephone}\nEmail: ${email}\n\nEnquiry:\n${comments}`;
  const mailtoUrl = `mailto:${BRAND.contact.email}?subject=${encodeURIComponent(
    'Nawal Flowers Enquiry'
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !comments.trim()) {
      setError('Please complete your name, email address, and enquiry message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-[#3A312B]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative grid max-h-[92vh] w-full max-w-[900px] grid-cols-1 overflow-y-auto overscroll-contain rounded-[16px] bg-white shadow-2xl md:grid-cols-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DDD7D2] bg-white text-[#4A3D34] hover:bg-[#F4F2F0]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Contact Info */}
        <div className="bg-[#F4F2F0] p-7 sm:p-9 md:col-span-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9E8677]">
            Contact Info
          </p>
          <h3
            id="contact-modal-title"
            className="mt-2 font-serif text-[32px] font-light leading-tight text-[#4A3D34]"
          >
            Contacts
          </h3>
          <div className="my-6 h-px w-full bg-[#DDD7D2]" />

          <div className="space-y-5 text-[13px] leading-relaxed text-[#595B5A]">
            <div className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9E8677]" />
              <div>
                <p>{BRAND.contact.poBox}</p>
                <p>{BRAND.contact.cityCountry}</p>
                <p>{BRAND.contact.addressLine1}</p>
                <p>{BRAND.contact.addressLine2}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#9E8677]" />
              <div>
                <p>
                  Tel:{' '}
                  <a
                    href={BRAND.contact.telHref}
                    className="text-[#4A3D34] hover:underline"
                  >
                    {BRAND.contact.tel}
                  </a>
                </p>
                <p>Fax: {BRAND.contact.fax}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#9E8677]" />
              <a
                href={BRAND.contact.emailHref}
                className="break-all text-[#4A3D34] hover:underline"
              >
                {BRAND.contact.email}
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="p-7 sm:p-9 md:col-span-3">
          {submitted ? (
            <div className="flex h-full flex-col justify-center py-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9E8677]">
                Enquiry Ready
              </p>
              <h4 className="mt-2 font-serif text-[30px] font-light text-[#4A3D34]">
                Thank you, {name}
              </h4>
              <p className="mt-3 text-[14px] leading-relaxed text-[#595B5A]">
                Your enquiry message is prepared. Click below to send it directly to{' '}
                <span className="text-[#4A3D34]">{BRAND.contact.email}</span> or copy the summary.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={mailtoUrl}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] bg-[#5A4A40] px-6 text-[12px] font-medium uppercase tracking-[0.12em] text-white hover:bg-[#4A3D34]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Open Email App
                </a>
                <button
                  type="button"
                  onClick={copySummary}
                  className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[#DDD7D2] px-5 text-[12px] font-medium uppercase tracking-[0.12em] text-[#5A4A40] hover:bg-[#F4F2F0]"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Copy Details'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9E8677]">
                Contact Form
              </p>
              <div>
                <label
                  htmlFor="nf-name"
                  className="mb-1.5 block text-[12px] text-[#595B5A]"
                >
                  Name *
                </label>
                <input
                  id="nf-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="h-11 w-full rounded-[4px] border border-[#DDD7D2] px-3.5 text-[14px] text-[#4A3D34] placeholder:text-[#A4978F] focus:border-[#5A4A40] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="nf-phone"
                    className="mb-1.5 block text-[12px] text-[#595B5A]"
                  >
                    Telephone
                  </label>
                  <input
                    id="nf-phone"
                    type="tel"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    placeholder="+973 ..."
                    className="h-11 w-full rounded-[4px] border border-[#DDD7D2] px-3.5 text-[14px] text-[#4A3D34] placeholder:text-[#A4978F] focus:border-[#5A4A40] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="nf-email"
                    className="mb-1.5 block text-[12px] text-[#595B5A]"
                  >
                    E-mail *
                  </label>
                  <input
                    id="nf-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="h-11 w-full rounded-[4px] border border-[#DDD7D2] px-3.5 text-[14px] text-[#4A3D34] placeholder:text-[#A4978F] focus:border-[#5A4A40] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="nf-enquiry"
                  className="mb-1.5 block text-[12px] text-[#595B5A]"
                >
                  Enquiry *
                </label>
                <textarea
                  id="nf-enquiry"
                  rows={4}
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Tell us about your arrangement, gift, or event..."
                  className="w-full rounded-[4px] border border-[#DDD7D2] px-3.5 py-2.5 text-[14px] text-[#4A3D34] placeholder:text-[#A4978F] focus:border-[#5A4A40] focus:outline-none"
                />
              </div>
              {error && <p className="text-[12px] text-[#A24B3F]">{error}</p>}
              <button
                type="submit"
                className="h-11 w-full cursor-pointer rounded-[4px] bg-[#5A4A40] px-6 text-[12px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#4A3D34]"
              >
                Prepare Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                             About / Story Modal                            */
/* -------------------------------------------------------------------------- */

interface AboutModalProps {
  open: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

export function AboutModal({ open, onClose, onOpenContact }: AboutModalProps) {
  if (!open) return null;

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-[#3A312B]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative max-h-[90vh] w-full max-w-[780px] overflow-y-auto overscroll-contain rounded-[16px] bg-white p-6 shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close about story"
          className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DDD7D2] text-[#4A3D34] hover:bg-[#F4F2F0]"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#9E8677]">
          About Us
        </p>
        <h3
          id="about-modal-title"
          className="mt-2 font-serif text-[36px] font-light leading-tight text-[#4A3D34]"
        >
          Our products are created with great attention to detail.
        </h3>

        <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-2">
          <div className="overflow-hidden rounded-[12px] bg-[#F4F2F0]">
            <img
              src={BRAND.aboutImage}
              alt="Nawal Flowers signature pink ranunculus arrangement"
              className="aspect-[16/10] w-full object-cover object-[85%_center]"
            />
          </div>
          <p className="text-[14px] leading-relaxed text-[#595B5A]">
            Founded and managed by {BRAND.founder} with a deeply-rooted passion
            for flowers and chocolates.
          </p>
        </div>

        <div className="mt-8 border-t border-[#E8E3DE] pt-6">
          <ul className="divide-y divide-[#EFECE8]">
            {MILESTONES.map((m) => (
              <li
                key={m.year}
                className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:gap-8"
              >
                <span className="font-serif text-[26px] font-normal tabular-nums text-[#9E8677] sm:w-20 sm:shrink-0">
                  {m.year}
                </span>
                <span className="text-[14px] text-[#4A3D34]">
                  {m.detail.replace(`${m.year} — `, '')}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <blockquote className="mt-8 rounded-[12px] bg-[#F4F2F0] p-6 text-center">
          <p className="font-serif text-[22px] font-light italic leading-snug text-[#4A3D34]">
            “{BRAND.founderQuote}”
          </p>
          <footer className="mt-2 text-[12px] uppercase tracking-[0.14em] text-[#838584]">
            {BRAND.founder}
          </footer>
        </blockquote>

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenContact();
            }}
            className="cursor-pointer rounded-[4px] bg-[#5A4A40] px-7 py-2.5 text-[12px] font-medium uppercase tracking-[0.12em] text-white hover:bg-[#4A3D34]"
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
}
