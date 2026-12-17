'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';

export const PARENT_POPUP_CLOSED_EVENT = 'parent-popup-closed';
const PARENT_DISMISSED_KEY = 'parentPopupDismissed';
const OFFERS_SEEN_KEY = 'offersPopupSeen';
const WHATSAPP_NUMBER = '971552043002';

const OFFERS = [
  {
    id: 'python',
    title: 'Python & Coding',
    tagline: '10-day holiday course · AED 500',
    image: '/offers/python-coding-camp.jpg',
    width: 895,
    height: 1200,
    alt: 'Winter Camp: Learn Python & Coding, Grade 6 to 9, 10-day holiday course for AED 500',
    message: "Hi Protutor360, I'm interested in the Winter Camp Python & Coding course (Grades 6–9).",
  },
  {
    id: 'languages',
    title: 'French or Spanish',
    tagline: '10-day holiday course · Grades 6–9',
    image: '/offers/french-spanish-camp.jpg',
    width: 1080,
    height: 1450,
    alt: 'Winter Camp: Learn French or Spanish this winter, 10-day holiday course for Grades 6 to 9',
    message: "Hi Protutor360, I'm interested in the Winter Camp French / Spanish course (Grades 6–9).",
  },
];

function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function safeGet(storage: 'local' | 'session', key: string) {
  try {
    return (storage === 'local' ? localStorage : sessionStorage).getItem(key);
  } catch {
    return null;
  }
}

export default function OffersPopup() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);

  const show = useCallback(() => {
    if (safeGet('session', OFFERS_SEEN_KEY)) return;
    setVisible(true);
  }, []);

  // Shows right after the parent form popup closes; for visitors who already
  // dismissed that popup earlier, shows shortly after load. Once per session.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onParentClosed = () => {
      timer = setTimeout(show, 400);
    };
    window.addEventListener(PARENT_POPUP_CLOSED_EVENT, onParentClosed);
    if (safeGet('local', PARENT_DISMISSED_KEY)) {
      timer = setTimeout(show, 1500);
    }
    return () => {
      window.removeEventListener(PARENT_POPUP_CLOSED_EVENT, onParentClosed);
      if (timer) clearTimeout(timer);
    };
  }, [show]);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(OFFERS_SEEN_KEY, 'true');
    } catch {}
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, dismiss]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="offers-popup-heading"
    >
      <div className="absolute inset-0 bg-navy-dark/70 backdrop-blur-sm" onClick={dismiss} />

      <div className="no-scrollbar relative w-full max-w-sm sm:max-w-3xl max-h-[94dvh] overflow-y-auto rounded-3xl bg-white shadow-2xl">
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 rounded-full bg-zinc-100 p-1.5 text-zinc-500 hover:text-navy transition-colors"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-4 sm:p-6">
          <div className="pr-8 text-center sm:pr-0">
            <span className="inline-block rounded-full bg-accent-blue/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent-blue">
              Winter Camp · Grades 6–9
            </span>
            <h3 id="offers-popup-heading" className="mt-2 text-lg font-extrabold tracking-tight text-navy sm:text-2xl">
              Make the most of the winter break
            </h3>
          </div>

          {/* Mobile: one poster at a time via tabs. Desktop: both side by side. */}
          <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl bg-zinc-100 p-1 sm:hidden" role="tablist">
            {OFFERS.map((offer, i) => (
              <button
                key={offer.id}
                type="button"
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(i)}
                className={`rounded-lg px-2 py-2 text-xs font-bold transition-colors ${
                  active === i ? 'bg-white text-navy shadow' : 'text-zinc-500'
                }`}
              >
                {offer.title}
              </button>
            ))}
          </div>

          <div className="mt-3 flex justify-center gap-5 sm:mt-5">
            {OFFERS.map((offer, i) => (
              <div key={offer.id} className={`${active === i ? 'flex' : 'hidden'} min-w-0 flex-col items-center sm:flex`}>
                <a href={waLink(offer.message)} target="_blank" rel="noopener noreferrer" aria-label={`Enquire about ${offer.title} on WhatsApp`}>
                  <Image
                    src={offer.image}
                    alt={offer.alt}
                    width={offer.width}
                    height={offer.height}
                    sizes="(min-width: 640px) 340px, 85vw"
                    priority
                    className="h-auto max-h-[calc(94dvh-13rem)] w-auto max-w-full rounded-xl border border-zinc-200 sm:max-h-[calc(94dvh-12rem)]"
                  />
                </a>
                <a
                  href={waLink(offer.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1ebe5a]"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12.001 2C6.478 2 2 6.477 2 12c0 1.892.526 3.66 1.438 5.166L2 22l4.964-1.406A9.945 9.945 0 0 0 12.001 22C17.523 22 22 17.523 22 12S17.523 2 12.001 2zm0 18.06a8.02 8.02 0 0 1-4.09-1.12l-.293-.174-2.946.834.84-2.87-.19-.295A8.02 8.02 0 0 1 3.94 12c0-4.446 3.616-8.06 8.061-8.06 4.444 0 8.06 3.614 8.06 8.06 0 4.446-3.616 8.06-8.06 8.06z" />
                  </svg>
                  Enquire: {offer.title}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
