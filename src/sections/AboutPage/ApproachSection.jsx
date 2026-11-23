import React from 'react';
import { Link } from 'react-router-dom';
import { RevealSection } from '../../components/RevealSection';
import { HandDrawnUnderline, VerticalBlueAccent, SketchArrowRight, SketchArrowDown } from '../../components/decorations/Decorations';
import { HeroLabSketch, AboutFlaskSketch, OpenNotebookSketch } from '../../components/illustrations/Illustrations';
import { IconResearch, IconExperiment, IconBodge, IconBuild, IconQuestion, IconExplore, IconLearn, IconIterate, IconIndependent, IconSmallScale, IconOpenEnded } from '../../components/icons/Icons';

export default function ApproachSection() {



  const approachItems = [
    {
      title: 'Independent',
      description: 'A self-driven lab, free to explore ideas that interest us.',
      icon: <IconIndependent />,
    },
    {
      title: 'Small-scale',
      description: 'Focused, lean experiments and practical prototypes.',
      icon: <IconSmallScale />,
    },
    {
      title: 'Open-ended',
      description: 'Not limited by fixed deliverables — we explore, learn and share what we find.',
      icon: <IconOpenEnded />,
    },
  ];


  return (
<RevealSection>
        <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#747985] mb-2">
              OUR APPROACH
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#252B39] tracking-tight">
              Independent, small-scale, and open-ended.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {approachItems.map((item) => (
              <div key={item.title} className="group space-y-3">
                <div>{item.icon}</div>
                <h3 className="text-lg font-semibold text-[#252B39]">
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
