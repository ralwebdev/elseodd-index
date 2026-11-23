import React from 'react';
import { Link } from 'react-router-dom';
import { RevealSection } from '../../components/RevealSection';
import { HandDrawnUnderline, VerticalBlueAccent, SketchArrowRight, SketchArrowDown } from '../../components/decorations/Decorations';
import { HeroLabSketch, AboutFlaskSketch, OpenNotebookSketch } from '../../components/illustrations/Illustrations';
import { IconResearch, IconExperiment, IconBodge, IconBuild, IconQuestion, IconExplore, IconLearn, IconIterate, IconIndependent, IconSmallScale, IconOpenEnded } from '../../components/icons/Icons';

export default function ActivitiesSection() {

  const coreActivities = [
    {
      title: 'Research',
      description: 'Explore interesting ideas.',
      icon: <IconResearch />,
    },
    {
      title: 'Experiment',
      description: 'Test possibilities with simple setups.',
      icon: <IconExperiment />,
    },
    {
      title: 'Bodge',
      description: 'Improvise, adapt and make it work.',
      icon: <IconBodge />,
    },
    {
      title: 'Build',
      description: 'Create small tools, prototypes and workflows.',
      icon: <IconBuild />,
    },
  ];


  return (
<RevealSection>
        <section
          aria-label="Core Lab Activities"
          className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 border-t border-[#E4E7EB]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E4E7EB]">
            {coreActivities.map((activity, idx) => (
              <div
                key={activity.title}
                className={`group py-6 sm:py-5 lg:py-2 ${
                  idx === 0
                    ? 'lg:pr-7'
                    : idx === coreActivities.length - 1
                    ? 'lg:pl-7'
                    : 'lg:px-7'
                } ${idx % 2 === 1 ? 'sm:pl-6 lg:pl-7' : 'sm:pr-6 lg:pr-7'}`}
              >
                <div className="mb-4">{activity.icon}</div>
                <h2 className="text-lg font-semibold text-[#252B39] mb-1.5">
                  {activity.title}
                </h2>
                <p className="text-[15px] text-[#747985] leading-relaxed">
                  {activity.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </RevealSection>
  );
}
