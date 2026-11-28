import React from 'react';
import { RevealSection } from '../../components/RevealSection';
import { HandDrawnUnderline } from '../../components/decorations/Decorations';
import {
  IconIndependent,
  IconSmallScale,
  IconOpenEnded,
} from '../../components/icons/Icons';

const approachItems = [
  {
    title: 'Independent',
    description: 'A self-driven lab, free to explore ideas that interest us — no external agenda, just curiosity.',
    icon: <IconIndependent />,
    sketchLabel: 'self-driven',
  },
  {
    title: 'Small-scale',
    description: 'Focused, lean experiments and practical prototypes that ship fast and teach even faster.',
    icon: <IconSmallScale />,
    sketchLabel: 'lean & focused',
  },
  {
    title: 'Open-ended',
    description: 'Not limited by fixed deliverables — we explore, learn and share whatever we find.',
    icon: <IconOpenEnded />,
    sketchLabel: 'no fixed end',
  },
];

export default function ApproachSection() {
  return (
    <RevealSection>
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-20">

        {/* Section header */}
        <div className="mb-8 sm:mb-14 max-w-2xl">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-4 h-0.5 bg-[#2684FF] rounded-full" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#747985]">
              Our Approach
            </p>
          </div>
          <h2 className="text-[1.6rem] sm:text-[1.9rem] font-bold text-[#252B39] tracking-tight leading-snug">
            Independent, small-scale, and{' '}
            <span className="relative inline-block text-[#2684FF] font-sketch text-[1.15em] leading-none">
              open-ended.
              <span className="block absolute left-0 right-0 -bottom-1.5">
                <HandDrawnUnderline className="w-full h-2.5" />
              </span>
            </span>
          </h2>
        </div>

        {/* Cards
            Floating annotation pills moved INSIDE the card top area (not -top-3)
            so they never clip on mobile.
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {approachItems.map((item, index) => (
            <div
              key={item.title}
              className="group relative flex flex-col bg-white border border-[#E4E7EB] rounded-2xl p-6 sm:p-7 hover:border-[#2684FF]/40 hover:shadow-md transition-all duration-300"
            >
              {/* Sketch annotation — now inline at top, never clips */}
              <span className="inline-block self-start mb-4 bg-[#EDF5FF] rounded-full px-3 py-0.5 font-sketch text-base font-bold text-[#2684FF]">
                {item.sketchLabel}
              </span>

              {/* Icon */}
              <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#EDF5FF] mb-4 sm:mb-5 group-hover:bg-[#2684FF]/10 transition-colors duration-300">
                {item.icon}
              </div>

              <h3 className="text-[1.05rem] font-semibold text-[#252B39] mb-2">{item.title}</h3>
              <p className="text-[15px] sm:text-[16px] text-[#747985] leading-[1.75] flex-1">{item.description}</p>

              {/* Numbered footer */}
              <div className="mt-5 pt-4 border-t border-[#F1F4F8] flex items-center gap-2">
                <span className="font-sketch text-sm font-bold text-[#2684FF] opacity-60">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 h-px bg-[#E4E7EB]" />
              </div>
            </div>
          ))}
        </div>

        {/* Closing note callout */}
        <div className="mt-8 sm:mt-14 flex items-start gap-4 p-5 sm:p-6 bg-[#F8FAFC] rounded-2xl border border-[#E4E7EB]">
          <div className="shrink-0 mt-0.5 w-8 h-8 rounded-lg bg-[#EDF5FF] flex items-center justify-center text-[#2684FF]">
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" aria-hidden="true">
              <path
                d="M10 2 C10 2 5 7 5 11 C5 13.76 7.24 16 10 16 C12.76 16 15 13.76 15 11 C15 7 10 2 10 2 Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M10 16 L10 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <p className="text-[16px] text-[#252B39] font-semibold leading-snug">
              Every experiment is a small bet.
            </p>
            <p className="text-[15px] sm:text-[16px] text-[#747985] mt-1.5 leading-[1.75]">
              We don&apos;t need them all to pay off — we just need to keep exploring, keep learning,
              and occasionally build something genuinely useful along the way.
            </p>
          </div>
        </div>

      </section>
    </RevealSection>
  );
}
