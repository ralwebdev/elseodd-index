import React from 'react';
import { HandDrawnUnderline } from '../../components/decorations/Decorations';
import { AboutFlaskSketch } from '../../components/illustrations/Illustrations';

export default function AboutHeroSection() {
  return (
    <section className="relative overflow-hidden max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-10 sm:pt-20 sm:pb-20">

      {/* Faint notebook-dot grid — desktop only to avoid visual noise on small screens */}
      <div
        className="pointer-events-none hidden sm:block absolute inset-0 notebook-dots opacity-[0.3]"
        aria-hidden="true"
      />

      <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-center">

        {/* Illustration — shown FIRST on mobile so the visual hooks attention immediately */}
        <div className="md:col-span-5 flex justify-center md:order-2 md:justify-end">
          {/* Cap the size on mobile so it doesn't eat the screen */}
          <div className="relative w-40 sm:w-56 md:w-full">
            <div
              className="absolute inset-0 rounded-full bg-[#2684FF]/8 blur-3xl scale-110"
              aria-hidden="true"
            />
            <AboutFlaskSketch />
          </div>
        </div>

        {/* Text column */}
        <div className="md:col-span-7 md:order-1 space-y-4 sm:space-y-6">

          {/* Eyebrow label */}
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-5 h-0.5 bg-[#2684FF] rounded-full" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#747985]">
              About elseodd.com
            </p>
          </div>

          {/* Headline — fluid size: 36px mobile → 52px desktop */}
          <h1 className="text-[2.1rem] sm:text-[2.8rem] md:text-[3.25rem] font-bold tracking-tight text-[#252B39] leading-[1.14]">
            A curiosity-driven research &amp;{' '}
            <span className="relative inline-block">
              <span className="text-[#2684FF] font-sketch font-bold text-[1.2em] leading-none tracking-normal">
                experiment
              </span>
              <span className="block absolute left-0 right-0 -bottom-2">
                <HandDrawnUnderline className="w-full h-3" />
              </span>
            </span>{' '}
            lab.
          </h1>

          {/* Sub-copy — slightly larger on desktop for comfortable reading */}
          <p className="text-base sm:text-lg text-[#747985] leading-[1.75] max-w-lg">
            Exploring odd ideas, testing possibilities, and building small things that work.
          </p>

          {/* Sketch tagline — hidden on the smallest screens where it wraps oddly */}
          <p className="hidden xs:block font-sketch text-sm text-[#2684FF] font-bold tracking-widest opacity-70">
            explore · experiment · build · learn
          </p>
        </div>

      </div>
    </section>
  );
}
