"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";

type ClientReviewsProps = {
  reviews: string[];
};

const SECONDS_PER_IMAGE = 6;

export default function ClientReviews({ reviews }: ClientReviewsProps) {
  const [selectedReview, setSelectedReview] = useState<number | null>(null);

  useEffect(() => {
    if (selectedReview === null) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedReview(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedReview]);

  // Each set carries its own trailing padding (pr-6) instead of relying on the track gap,
  // so both halves of the track are exactly equal and translateX(-50%) has no jump.
  function renderSet(isDuplicate: boolean) {
    return (
      <ul
        aria-hidden={isDuplicate || undefined}
        className={`flex shrink-0 gap-6 pr-6 ${isDuplicate ? "marquee-duplicate" : ""}`}
      >
        {reviews.map((src, index) => (
          <li key={src} className="shrink-0">
            <button
              type="button"
              tabIndex={isDuplicate ? -1 : undefined}
              aria-label={isDuplicate ? undefined : `View client review ${index + 1} full size`}
              onClick={() => setSelectedReview(index)}
              className="block rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F3F]"
            >
              <Image
                src={src}
                alt={isDuplicate ? "" : `Client review ${index + 1}`}
                width={0}
                height={0}
                sizes="(min-width:768px) 720px, 90vw"
                className="h-80 w-auto max-w-none rounded-xl md:h-96"
              />
            </button>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <>
      <div className="marquee scrollbar-hidden mt-12" role="region" aria-label="Client reviews">
        <div
          className="marquee-track flex w-max"
          style={{ "--marquee-duration": `${reviews.length * SECONDS_PER_IMAGE}s` } as CSSProperties}
        >
          {renderSet(false)}
          {renderSet(true)}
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
            className="absolute right-5 top-5 z-10 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#10241E]"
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
