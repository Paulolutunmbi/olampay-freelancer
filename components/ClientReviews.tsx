"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type ClientReviewsProps = {
  reviews: string[];
};

export default function ClientReviews({ reviews }: ClientReviewsProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);
  const [selectedReview, setSelectedReview] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (selectedReview !== null || isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scroller = scrollerRef.current;
    const firstSet = firstSetRef.current;
    if (!scroller || !firstSet) return;

    let frame = 0;
    let previousTime = 0;
    const scroll = (time: number) => {
      if (previousTime) {
        scroller.scrollLeft += (time - previousTime) * 0.04;
        const loopWidth = firstSet.offsetWidth + 20;
        if (loopWidth > 20 && scroller.scrollLeft >= loopWidth) {
          scroller.scrollLeft -= loopWidth;
        }
      }
      previousTime = time;
      frame = window.requestAnimationFrame(scroll);
    };

    frame = window.requestAnimationFrame(scroll);
    return () => window.cancelAnimationFrame(frame);
  }, [isPaused, selectedReview, reviews.length]);

  useEffect(() => {
    if (selectedReview === null) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedReview(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedReview]);

  function renderReviews(isDuplicate = false) {
    return reviews.map((src, index) => (
      <button
        key={`${isDuplicate ? "duplicate-" : ""}${src}`}
        type="button"
        tabIndex={isDuplicate ? -1 : undefined}
        aria-label={`View client review ${index + 1} full size`}
        onClick={() => setSelectedReview(index)}
        className="relative h-44 w-[min(85vw,48rem)] shrink-0 overflow-hidden rounded-2xl border border-[#E3DED5] bg-white shadow-sm md:h-56"
      >
        <Image src={src} alt={`Client review ${index + 1}`} fill sizes="(min-width:1280px) 768px, 85vw" className="object-contain p-2" />
      </button>
    ));
  }

  return (
    <>
      <div
        ref={scrollerRef}
        className="scrollbar-hidden mt-10 overflow-x-auto pb-4"
        aria-label="Client reviews"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
      >
        <div className="flex w-max gap-5">
          <div ref={firstSetRef} className="flex shrink-0 gap-5">
            {renderReviews()}
          </div>
          <div aria-hidden="true" className="flex shrink-0 gap-5">
            {renderReviews(true)}
          </div>
        </div>
      </div>
      {selectedReview !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Client review ${selectedReview + 1}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelectedReview(null)}
        >
          <button
            type="button"
            aria-label="Close enlarged review"
            onClick={() => setSelectedReview(null)}
            className="absolute right-5 top-5 z-10 rounded-full bg-white px-4 py-2 font-semibold text-[#10241E]"
          >
            Close
          </button>
          <div className="relative h-[88dvh] max-h-[calc(100dvh-2rem)] w-full max-w-6xl" onClick={(event) => event.stopPropagation()}>
            <Image
              src={reviews[selectedReview]}
              alt={`Client review ${selectedReview + 1}`}
              fill
              sizes="(min-width:1280px) 1152px, 100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
