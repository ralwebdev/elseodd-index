import React from 'react';
import { RevealSection } from '../../components/RevealSection';
import { IconResearch, IconExperiment, IconBuild } from '../../components/icons/Icons';

const whatWeDo = [
  {
    title: 'Research',
    description: 'Ask, explore, and understand interesting problems deeply before jumping to solutions.',
    icon: <IconResearch />,
    bg: 'bg-[#EDF5FF]',
    num: '01',
  },
  {
    title: 'Experiment',
    description: 'Try out ideas, run small focused tests, and let the results guide what comes next.',
    icon: <IconExperiment />,
    bg: 'bg-[#F0FDF4]',
    num: '02',
  },
  {
    title: 'Build',
    description: 'Turn working ideas into simple, useful workflows and prototypes that do real things.',
    icon: <IconBuild />,
    bg: 'bg-[#FFF7ED]',
    num: '03',
  },
];

export default function WhatWeDoSection() {
  return (
    <RevealSection>
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-20 border-t border-[#E4E7EB]">

        {/* Header */}
        <div className="mb-8 sm:mb-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-px bg-[#2684FF]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9099A6]">
              What We Do
            </span>
          </div>
          <h2 className="text-[1.55rem] sm:text-[1.9rem] font-bold text-[#1E2432] tracking-tight leading-snug">
            Practical exploration,{' '}
            <span className="font-sketch text-[#2684FF] text-[1.1em]">step by step.</span>
          </h2>
          <p className="mt-3 text-[1rem] sm:text-[1.0625rem] text-[#5A6270] leading-[1.8] max-w-lg">
            Three modes of working. One continuous loop of learning.
          </p>
        </div>

        {/* Cards — stacked on mobile, row on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {whatWeDo.map((item) => (
            <div
              key={item.title}
              className="group relative bg-white rounded-2xl border border-[#E8ECF0] p-6 hover:border-[#2684FF]/50 hover:shadow-lg transition-all duration-300"
            >
              {/* Faint step number */}
              <span
                className="absolute top-5 right-5 font-sketch text-4xl font-bold text-[#EDF0F4] group-hover:text-[#2684FF]/12 transition-colors select-none"
                aria-hidden="true"
              >
                {item.num}
              </span>

              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mb-5`}>
                {item.icon}
              </div>

              <h3 className="text-[1.05rem] font-semibold text-[#1E2432] mb-2">{item.title}</h3>
              <p className="text-[0.9375rem] text-[#5A6270] leading-[1.8]">{item.description}</p>

              {/* Hover bottom bar */}
              <span className="absolute bottom-0 left-5 right-5 h-[2px] bg-[#2684FF] rounded-full scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
            </div>
          ))}
        </div>

      </section>
    </RevealSection>
  );
}
