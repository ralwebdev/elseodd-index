import React from 'react';
import { HandDrawnUnderline } from '../../components/decorations/Decorations';
import { AboutFlaskSketch } from '../../components/illustrations/Illustrations';

export default function AboutHeroSection() {
  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-12 sm:pt-16 sm:pb-20">
      <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12">

        {/* Illustration — small and centred on mobile, right column on desktop */}
        <div className="flex justify-center md:order-2 md:flex-shrink-0">
          <div className="w-36 sm:w-48 md:w-64 lg:w-72">
            <AboutFlaskSketch />
          </div>
        </div>

        {/* Text block */}
        <div className="md:order-1 flex-1 space-y-5">
          {/* Eyebrow */}
          <div className="flex items-center gap-2">
            <span className="w-4 h-px bg-[#2684FF]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9099A6]">
              About the Lab
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-[2rem] sm:text-[2.6rem] md:text-[3rem] font-bold tracking-tight text-[#1E2432] leading-[1.15]">
            A curiosity-driven<br className="hidden sm:block" /> research &amp;{' '}
            <span className="relative inline-block whitespace-nowrap">
              <span className="text-[#2684FF] font-sketch text-[1.18em] leading-none">
                experiment
              </span>
              <span className="block absolute left-0 right-0 -bottom-1.5">
                <HandDrawnUnderline className="w-full h-2.5" />
              </span>
            </span>
            {' '}lab.
          </h1>

          {/* Sub-copy */}
          <p className="text-[1.0625rem] sm:text-[1.125rem] text-[#5A6270] leading-[1.8] max-w-md">
            Exploring odd ideas, testing possibilities, and building small things that work — just because they're worth trying.
          </p>

          {/* Sketch tagline */}
          <p className="font-sketch text-[#2684FF] text-base font-bold tracking-widest opacity-60">
            explore · experiment · build · learn
          </p>
        </div>

      </div>
    </section>
  );
}
