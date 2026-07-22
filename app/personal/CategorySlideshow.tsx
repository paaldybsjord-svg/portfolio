'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { PersonalPhoto } from '@/data/personal';

export default function CategorySlideshow({ photos }: { photos: PersonalPhoto[] }) {
  const [index, setIndex] = useState(0);
  const total = photos.length;
  const photo = photos[index];

  function prev() {
    setIndex((i) => (i - 1 + total) % total);
  }

  function next() {
    setIndex((i) => (i + 1) % total);
  }

  return (
    <div>
      <div className="relative w-full h-[70vh] max-h-[650px] rounded-xl overflow-hidden bg-slate-100 shadow-sm">
        <Image
          key={photo.image}
          src={photo.image}
          alt={photo.caption}
          fill
          className="object-contain"
          priority={index === 0}
        />
        {total > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/90 text-navy shadow hover:bg-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={next}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/90 text-navy shadow hover:bg-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-white/90 text-navy text-xs font-medium">
              {index + 1} / {total}
            </span>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="flex flex-wrap gap-1.5 justify-center mt-3">
          {photos.map((p, i) => (
            <button
              key={p.image}
              onClick={() => setIndex(i)}
              aria-label={`Go to ${p.caption}`}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === index ? 'bg-accent' : 'bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
