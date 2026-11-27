import React from 'react';
import { RevealSection } from '../../components/RevealSection';
import { HandDrawnUnderline, VerticalBlueAccent } from '../../components/decorations/Decorations';
import { OpenNotebookSketch } from '../../components/illustrations/Illustrations';

export default function PhilosophySection() {
  return (
    <RevealSection>
      <section className="border-t border-[#E4E7EB] bg-[#F8FAFC]/60 py-12 sm:py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">

            {/* Notebook card — desktop only sidebar */}
            <div className="hidden md:flex md:col-span-3 justify-center">
              <div className="p-6 bg-white rounded-2xl border border-[#E4E7EB] shadow-sm text-center">
                <OpenNotebookSketch />
                <p className="mt-4 font-sketch text-[#2684FF] text-lg font-bold leading-tight">
                  Notes from<br />the lab
                </p>
              </div>
            </div>

            {/* Text body */}
            <div className="md:col-span-9 space-y-5">

              {/* Headline */}
              <h2 className="text-[1.6rem] sm:text-[2rem] font-bold text-[#252B39] leading-snug tracking-tight">
                Not everything needs a business case.{' '}
                Sometimes,{' '}
                <span className="relative inline-block text-[#2684FF] font-sketch font-bold text-[1.2em] leading-none tracking-normal">
                  curiosity is enough.
                  <span className="block absolute left-0 right-0 -bottom-1.5">
                    <HandDrawnUnderline className="w-full h-2.5" />
                  </span>
                </span>
              </h2>

              {/* Body — consistent 17px across breakpoints for comfortable reading */}
              <div className="space-y-4 text-[17px] leading-[1.8]">
                <div className="flex gap-3">
                  <VerticalBlueAccent />
                  <p className="text-[#252B39]/90">
                    elseodd.com is an independent lab for curious research, creative bodging,
                    and small-scale experiments — turning odd ideas into working workflows and prototypes.
                  </p>
                </div>

                <p className="text-[#747985]">
                  We explore ideas because they are interesting, challenging, unusual, or simply
                  worth trying. Some experiments become useful tools, some lead to new questions,
                  and others teach us what doesn&apos;t work.
                </p>

                <p className="font-semibold text-[#252B39]">
                  The objective is to explore, experiment, build, and learn.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </RevealSection>
  );
}
