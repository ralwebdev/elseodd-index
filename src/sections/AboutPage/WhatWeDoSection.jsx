import React from 'react';
import { RevealSection } from '../../components/RevealSection';
import { IconResearch, IconExperiment, IconBuild } from '../../components/icons/Icons';

const whatWeDo = [
  {
    title: 'Research',
    description: 'Ask, explore, and understand interesting problems deeply before jumping to solutions.',
    icon: <IconResearch />,
    accent: 'bg-[#EDF5FF]',
    tag: '01',
  },
  {
    title: 'Experiment',
    description: 'Try out ideas, run small tests, and let the results guide the next step.',
    icon: <IconExperiment />,
    accent: 'bg-[#F0FDF4]',
    tag: '02',
  },
  {
    title: 'Build',
    description: 'Turn working ideas into simple, useful workflows and prototypes.',
    icon: <IconBuild />,
    accent: 'bg-[#FFF7ED]',
    tag: '03',
  },
];

export default function WhatWeDoSection() {
  return (
    <RevealSection>
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-20 border-t border-[#E4E7EB]">

        {/* Section header — stacked always, not side-by-side, to stay readable on small screens */}
        <div className="mb-8 sm:mb-12">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-4 h-0.5 bg-[#2684FF] rounded-full" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#747985]">
              What We Do
            </p>
          </div>
          <h2 className="text-[1.6rem] sm:text-[1.9rem] font-bold text-[#252B39] tracking-tight leading-snug">
            Practical exploration,{' '}
            <span className="font-sketch text-[#2684FF] text-[1.1em]">step by step.</span>
          </h2>
          <p className="mt-3 text-[16px] sm:text-[17px] text-[#747985] leading-[1.75] max-w-lg">
            Three modes of working, one continuous loop of learning.
          </p>
        </div>

        {/* Cards — 1 column on mobile, 3 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {whatWeDo.map((item) => (
            <div
              key={item.title}
              className="group relative bg-white border border-[#E4E7EB] rounded-2xl p-6 sm:p-7 hover:border-[#2684FF]/40 hover:shadow-md transition-all duration-300"
            >
              {/* Sketch tag number — faint watermark */}
              <span className="absolute top-4 right-5 font-sketch text-3xl font-bold text-[#EAECEF] group-hover:text-[#2684FF]/20 transition-colors duration-300 select-none" aria-hidden="true">
                {item.tag}
              </span>

              {/* Icon bubble */}
              <div className={`inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl ${item.accent} mb-4 sm:mb-5`}>
                {item.icon}
              </div>

              <h3 className="text-[1.05rem] font-semibold text-[#252B39] mb-2">{item.title}</h3>
              <p className="text-[15px] sm:text-[16px] text-[#747985] leading-[1.75]">{item.description}</p>

              {/* Bottom accent line on hover */}
              <span className="block absolute bottom-0 left-6 right-6 h-0.5 bg-[#2684FF] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 rounded-full" />
            </div>
          ))}
        </div>

      </section>
    </RevealSection>
  );
}
