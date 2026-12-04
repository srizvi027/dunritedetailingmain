"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/content";

function GiftIllustration() {
  return (
    <svg viewBox="0 0 220 190" className="h-full w-full" fill="none" aria-hidden>
      <path d="M110 48C59 5 41 49 67 57c17 5 32-1 43-9Zm0 0c51-43 69 1 43 9-17 5-32-1-43-9Z" stroke="#ed1a70" strokeWidth="10" strokeLinecap="round" />
      <path d="M45 75h130v91H45z" fill="#c5145a" />
      <path d="M35 64h150v27H35z" fill="#ed1a70" />
      <path d="M99 64h22v102H99z" fill="#f3c969" />
      <path d="M99 64h22v27H99z" fill="#ffe39b" />
      <path d="M57 105h38v5H57zm70 0h38v5h-38z" fill="#ff6ca5" opacity=".65" />
      <path d="m27 45 4 9 9 4-9 4-4 9-4-9-9-4 9-4 4-9Zm166 25 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" fill="#f3c969" />
    </svg>
  );
}

function Snowflake({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path d="M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7M8 4l4 4 4-4M8 20l4-4 4 4M3 11l5-1 1-5M21 13l-5 1-1 5M3 13l5 1 1 5M21 11l-5-1-1-5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HolidayOfferPopup() {
  const [open, setOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 7000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("dr:scroll-lock", { detail: true }));
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      window.dispatchEvent(new CustomEvent("dr:scroll-lock", { detail: false }));
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="holiday-popup-backdrop fixed inset-0 z-[200] grid place-items-center overflow-hidden bg-black/80 p-3 backdrop-blur-md sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="holiday-offer-title"
        className="holiday-popup-card relative grid w-full max-w-[760px] grid-cols-1 items-center gap-3 overflow-hidden rounded-3xl border border-pink/30 bg-[#080b10] px-5 pb-5 pt-14 shadow-[0_0_90px_rgba(237,26,112,0.2)] sm:grid-cols-[0.85fr_1.15fr] sm:gap-8 sm:p-9"
      >
        <div aria-hidden className="pointer-events-none absolute -right-12 -top-14 size-44 rounded-full bg-pink/10 blur-3xl" />
        <Snowflake className="pointer-events-none absolute left-6 top-6 size-5 text-pink/70" />
        <button
          ref={closeRef}
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close holiday offer"
          className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white transition-colors hover:border-pink hover:bg-pink/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        <div className={`holiday-popup-art relative mx-auto aspect-[22/19] w-[min(48vw,190px)] ${revealed ? "holiday-popup-art-revealed aspect-square" : ""}`}>
          <div className="absolute inset-4 rounded-full bg-pink/15 blur-2xl" />
          {revealed ? (
            <div className="holiday-coupon relative grid aspect-square place-items-center rounded-[28px] border border-pink/50 bg-gradient-to-br from-white via-[#fff5f9] to-[#ffd6e5] text-center shadow-[0_12px_50px_rgba(237,26,112,0.24)]">
              <Snowflake className="absolute left-4 top-4 size-5 text-pink/70" />
              <Snowflake className="absolute bottom-4 right-4 size-5 rotate-12 text-pink/70" />
              <div>
                <span className="block font-display text-[clamp(2.4rem,12vw,4rem)] font-extrabold leading-none tracking-[-0.08em] text-pink">
                  25%
                </span>
                <span className="mt-2 block text-xs font-extrabold uppercase tracking-[0.2em] text-black">
                  off the second
                </span>
              </div>
            </div>
          ) : (
            <GiftIllustration />
          )}
        </div>

        <div className="relative z-[1] text-center sm:text-left">
          <p className="eyebrow mb-2 text-pink">
            {revealed ? "A holiday offer" : "A little holiday surprise"}
          </p>
          <h2
            id="holiday-offer-title"
            className="font-display text-[clamp(1.35rem,5vw,2rem)] font-extrabold uppercase leading-tight tracking-tight"
          >
            {revealed ? "Book two cars. Save on the second." : "A gift for your driveway."}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-silver sm:text-base">
            {revealed
              ? "Bring both vehicles in together and get 25% off the second detail."
              : "Unwrap a seasonal deal when you book detailing for two vehicles together."}
          </p>
          {revealed ? (
            <>
              <a
                href={SITE.bookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-pink mt-4 w-full px-5 py-3 text-center text-xs sm:mt-5 sm:w-auto"
              >
                Book two cars <span className="arrow" aria-hidden>→</span>
              </a>
              <p className="mt-2 text-xs text-steel">Both vehicles must be paid for at the same time.</p>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="btn btn-pink mt-4 w-full px-5 py-3 text-xs sm:mt-5 sm:w-auto"
            >
              Unwrap your offer <span className="arrow" aria-hidden>→</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
