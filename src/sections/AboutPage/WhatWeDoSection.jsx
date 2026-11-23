import React from 'react';
import { Link } from 'react-router-dom';
import { RevealSection } from '../../components/RevealSection';
import { HandDrawnUnderline, VerticalBlueAccent, SketchArrowRight, SketchArrowDown } from '../../components/decorations/Decorations';
import { HeroLabSketch, AboutFlaskSketch, OpenNotebookSketch } from '../../components/illustrations/Illustrations';
import { IconResearch, IconExperiment, IconBodge, IconBuild, IconQuestion, IconExplore, IconLearn, IconIterate, IconIndependent, IconSmallScale, IconOpenEnded } from '../../components/icons/Icons';

export default function WhatWeDoSection() {

  const whatWeDo = [
    {
      title: 'Research',
      description: 'Ask, explore, and understand interesting problems.',
      icon: <IconResearch />,
    },
    {
      title: 'Experiment',
      description: 'Try out ideas, run small tests, and learn from the results.',
      icon: <IconExperiment />,
    },
    {
      title: 'Build',
      description: 'Turn working ideas into simple workflows and prototypes.',
      icon: <IconBuild />,
    },
  ];




  return (
<RevealSection>
        <section className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-[#E4E7EB]">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#747985] mb-2">
              WHAT WE DO
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#252B39] tracking-tight">
              Practical exploration, step by step.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E4E7EB]">
            {whatWeDo.map((item, idx) => (
              <div
                key={item.title}
                className={`group py-6 md:py-2 ${
                  idx === 0
                    ? 'md:pr-8'
                    : idx === whatWeDo.length - 1
                    ? 'md:pl-8'
                    : 'md:px-8'
                }`}
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-lg font-semibold text-[#252B39] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-[15px] text-[#747985] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </RevealSection>
  );
}
