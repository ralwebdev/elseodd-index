import React from 'react';
import { RevealSection } from '../../components/RevealSection';
import { SketchArrowRight, SketchArrowDown } from '../../components/decorations/Decorations';
import {
  IconQuestion,
  IconExplore,
  IconBuild,
  IconLearn,
  IconIterate,
} from '../../components/icons/Icons';

const processSteps = [
  {
    title: 'Question',
    description: 'A curiosity, problem, or odd idea.',
    icon: <IconQuestion />,
  },
  {
    title: 'Explore',
    description: 'Research, tinker and test possibilities.',
    icon: <IconExplore />,
  },
  {
    title: 'Build',
    description: 'Turn concepts into small prototypes.',
    icon: <IconBuild />,
  },
  {
    title: 'Learn',
    description: "See what works, what doesn't, and why.",
    icon: <IconLearn />,
  },
  {
    title: 'Iterate',
    description: 'Refine, reuse, or move on.',
    icon: <IconIterate />,
  },
];

export default function ProcessSection() {
  return (
    <RevealSection>
      <section className="relative overflow-hidden bg-[#F8FAFC] border-t border-b border-[#E4E7EB] py-12 sm:py-20">

        {/* Faint grid texture — desktop only */}
        <div
          className="pointer-events-none hidden sm:block absolute inset-0 notebook-dots opacity-[0.3]"
          aria-hidden="true"
        />

        <div className="relative max-w-5xl mx-auto px-5 sm:px-8">

          {/* Header */}
          <div className="max-w-2xl mb-10 sm:mb-14">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="inline-block w-4 h-0.5 bg-[#2684FF] rounded-full" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#747985]">
                How We Explore Ideas
              </p>
            </div>
            <h2 className="text-[1.6rem] sm:text-[1.9rem] font-bold text-[#252B39] tracking-tight leading-snug">
              From a question to a{' '}
              <span className="font-sketch text-[#2684FF] text-[1.1em]">working experiment.</span>
            </h2>
            <p className="text-[#747985] text-[16px] sm:text-[17px] mt-3 leading-[1.75]">
              We keep the process simple and hands-on — explore, test, build, and learn
              in small, focused cycles.
            </p>
          </div>

          {/*
            Process steps:
            - Mobile: vertical list, full-width cards, centered down-arrows
            - Desktop (lg+): horizontal row with right-arrows between cards
          */}
          <div className="flex flex-col lg:flex-row lg:items-stretch gap-3 lg:gap-1">
            {processSteps.map((step, index) => (
              <React.Fragment key={step.title}>

                {/* Step card */}
                <div className="group flex-1 relative bg-white border border-[#E4E7EB] rounded-2xl overflow-hidden
                                flex flex-row lg:flex-col items-center lg:items-start
                                gap-4 p-5 lg:p-6
                                hover:border-[#2684FF]/50 hover:shadow-md transition-all duration-300">

                  {/* Step number watermark — right side, capped so it doesn't overflow on mobile */}
                  <span
                    className="absolute top-2 right-3 font-sketch text-4xl sm:text-5xl font-bold text-[#EAECEF] group-hover:text-[#2684FF]/15 transition-colors duration-300 leading-none select-none"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  {/* Icon bubble */}
                  <div className="shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-[#EDF5FF] group-hover:bg-[#2684FF]/10 transition-colors duration-300">
                    {step.icon}
                  </div>

                  {/* Text */}
                  <div className="min-w-0">
                    <h3 className="text-[1rem] font-semibold text-[#252B39] mb-1">
                      {step.title}
                    </h3>
                    <p className="text-[15px] sm:text-[16px] text-[#747985] leading-[1.7]">
                      {step.description}
                    </p>
                  </div>

                  {/* Bottom accent bar — desktop hover only */}
                  <span className="hidden lg:block absolute bottom-0 left-5 right-5 h-0.5 bg-[#2684FF] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 rounded-full" />
                </div>

                {/* Arrows between steps */}
                {index < processSteps.length - 1 && (
                  <>
                    {/* Desktop: right arrow centred vertically in the row */}
                    <div className="hidden lg:flex items-center justify-center shrink-0 pt-4 px-0.5">
                      <SketchArrowRight />
                    </div>
                    {/* Mobile: down arrow centred under each card */}
                    <div className="lg:hidden flex justify-center py-0.5">
                      <SketchArrowDown />
                    </div>
                  </>
                )}

              </React.Fragment>
            ))}
          </div>

        </div>
      </section>
    </RevealSection>
  );
}
