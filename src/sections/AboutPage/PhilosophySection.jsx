import React from 'react';
import { RevealSection } from '../../components/RevealSection';
import { HandDrawnUnderline } from '../../components/decorations/Decorations';

export default function PhilosophySection() {
  return (
    <RevealSection>
      <section className="border-t border-[#E4E7EB] bg-[#F8FAFC] py-12 sm:py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">

          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-5">
            <span className="w-4 h-px bg-[#2684FF]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9099A6]">
              Our Philosophy
            </span>
          </div>

          {/* Pull-quote headline */}
          <h2 className="text-[1.55rem] sm:text-[2rem] font-bold text-[#1E2432] leading-[1.3] tracking-tight max-w-2xl">
            Not everything needs a business case.{' '}
            Sometimes,{' '}
            <span className="relative inline-block text-[#2684FF] font-sketch text-[1.18em] leading-none">
              curiosity is enough.
              <span className="block absolute left-0 right-0 -bottom-1">
                <HandDrawnUnderline className="w-full h-2.5" />
              </span>
            </span>
          </h2>

          {/* Body text — full width, comfortable line length */}
          <div className="mt-8 space-y-5 text-[1.0625rem] sm:text-[1.0625rem] leading-[1.85] max-w-2xl">
            <p className="text-[#2A3140] border-l-2 border-[#2684FF] pl-4">
              elseodd.com is an independent lab for curious research, creative bodging,
              and small-scale experiments — turning odd ideas into working workflows and prototypes.
            </p>

            <p className="text-[#5A6270]">
              We explore ideas because they are interesting, challenging, unusual, or simply
              worth trying. Some experiments become useful tools, some lead to new questions,
              and others teach us what doesn&apos;t work — and that&apos;s just as valuable.
            </p>

            <p className="font-semibold text-[#1E2432]">
              The objective is simple: explore, experiment, build, and learn.
            </p>
          </div>

        </div>
      </section>
    </RevealSection>
  );
}
