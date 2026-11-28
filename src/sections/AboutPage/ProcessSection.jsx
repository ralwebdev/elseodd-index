import React from 'react';
import { RevealSection } from '../../components/RevealSection';
import { SketchArrowDown } from '../../components/decorations/Decorations';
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
    description: 'A curiosity, problem, or odd idea worth chasing.',
    icon: <IconQuestion />,
  },
  {
    title: 'Explore',
    description: "Research, tinker, and test what's possible.",
    icon: <IconExplore />,
  },
  {
    title: 'Build',
    description: 'Turn the best ideas into small, working prototypes.',
    icon: <IconBuild />,
  },
  {
    title: 'Learn',
    description: "See what works, what doesn't, and understand why.",
    icon: <IconLearn />,
  },
  {
    title: 'Iterate',
    description: 'Refine, reuse, or move on to the next thing.',
    icon: <IconIterate />,
  },
];

export default function ProcessSection() {
  return (
    <RevealSection>
      <section className="bg-[#F8FAFC] border-t border-b border-[#E4E7EB] py-12 sm:py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">

          {/* Header */}
          <div className="mb-8 sm:mb-12">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-px bg-[#2684FF]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9099A6]">
                How We Work
              </span>
            </div>
            <h2 className="text-[1.55rem] sm:text-[1.9rem] font-bold text-[#1E2432] tracking-tight leading-snug">
              From a question to a{' '}
              <span className="font-sketch text-[#2684FF] text-[1.1em]">working experiment.</span>
            </h2>
            <p className="mt-3 text-[1rem] sm:text-[1.0625rem] text-[#5A6270] leading-[1.8] max-w-lg">
              Simple, hands-on, and cyclical — we explore, test, build, and learn in tight loops.
            </p>
          </div>

          {/*
            Mobile layout: vertical timeline with a left-side coloured number column.
            Desktop (lg+): horizontal row of cards.
          */}

          {/* ── MOBILE TIMELINE (hidden on lg+) ── */}
          <div className="flex flex-col gap-0 lg:hidden">
            {processSteps.map((step, index) => (
              <div key={step.title} className="flex gap-4">
                {/* Left: number + connecting line */}
                <div className="flex flex-col items-center">
                  <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#EDF5FF] border-2 border-[#2684FF]/30 shrink-0">
                    <span className="font-sketch text-sm font-bold text-[#2684FF] leading-none">
                      {index + 1}
                    </span>
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="flex-1 w-px bg-[#E4E7EB] my-1 min-h-[2rem]" />
                  )}
                </div>

                {/* Right: card content */}
                <div className={`flex-1 pb-6 ${index === processSteps.length - 1 ? '' : ''}`}>
                  <div className="bg-white border border-[#E8ECF0] rounded-2xl p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-lg bg-[#EDF5FF] flex items-center justify-center shrink-0">
                        {step.icon}
                      </div>
                      <h3 className="text-[1rem] font-semibold text-[#1E2432]">{step.title}</h3>
                    </div>
                    <p className="text-[0.9375rem] text-[#5A6270] leading-[1.8]">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ── DESKTOP HORIZONTAL ROW (hidden below lg) ── */}
          <div className="hidden lg:flex items-stretch gap-2">
            {processSteps.map((step, index) => (
              <React.Fragment key={step.title}>
                <div className="group flex-1 relative bg-white border border-[#E8ECF0] rounded-2xl p-6 flex flex-col hover:border-[#2684FF]/50 hover:shadow-md transition-all duration-300">
                  {/* Step number watermark */}
                  <span
                    className="absolute top-3 right-4 font-sketch text-5xl font-bold text-[#EDF0F4] group-hover:text-[#2684FF]/12 transition-colors leading-none select-none"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="w-10 h-10 rounded-xl bg-[#EDF5FF] flex items-center justify-center mb-4 group-hover:bg-[#2684FF]/10 transition-colors">
                    {step.icon}
                  </div>

                  <h3 className="text-[0.95rem] font-semibold text-[#1E2432] mb-1.5">{step.title}</h3>
                  <p className="text-[0.875rem] text-[#5A6270] leading-[1.75]">{step.description}</p>

                  <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#2684FF] rounded-full scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                </div>

                {index < processSteps.length - 1 && (
                  <div className="flex items-center justify-center shrink-0 px-0.5 text-[#C8CDD6]">
                    <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" aria-hidden="true">
                      <path d="M4 10 H16 M12 6 L16 10 L12 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

        </div>
      </section>
    </RevealSection>
  );
}
