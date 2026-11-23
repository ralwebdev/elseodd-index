import React from 'react';
import { Link } from 'react-router-dom';
import { RevealSection } from '../../components/RevealSection';
import { HandDrawnUnderline, VerticalBlueAccent, SketchArrowRight, SketchArrowDown } from '../../components/decorations/Decorations';
import { HeroLabSketch, AboutFlaskSketch, OpenNotebookSketch } from '../../components/illustrations/Illustrations';
import { IconResearch, IconExperiment, IconBodge, IconBuild, IconQuestion, IconExplore, IconLearn, IconIterate, IconIndependent, IconSmallScale, IconOpenEnded } from '../../components/icons/Icons';

export default function ProcessSection() {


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



  return (
<RevealSection>
        <section className="bg-[#F8FAFC] border-t border-b border-[#E4E7EB] py-16 sm:py-20">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#747985] mb-2">
                HOW WE EXPLORE IDEAS
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#252B39] tracking-tight">
                From a question to a working experiment.
              </h2>
              <p className="text-[#747985] text-[15px] sm:text-base mt-3 leading-relaxed">
                We keep the process simple and hands-on — explore, test, build, and learn in small, focused cycles.
              </p>
            </div>

            {/* 5-step process flow: Horizontal on lg+, stacked cleanly on mobile */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-2 lg:gap-1">
              {processSteps.map((step, index) => (
                <React.Fragment key={step.title}>
                  <div className="group flex-1 bg-white lg:bg-transparent border border-[#E4E7EB] lg:border-0 rounded-xl p-5 lg:p-2 flex lg:flex-col items-start gap-4 lg:gap-3">
                    <div className="shrink-0">{step.icon}</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-sketch text-sm text-[#2684FF] font-bold">
                          0{index + 1}
                        </span>
                        <h3 className="text-base font-semibold text-[#252B39]">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-sm text-[#747985] mt-1 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Hand-drawn connecting arrow between steps */}
                  {index < processSteps.length - 1 && (
                    <>
                      <div className="hidden lg:flex items-center pt-5 px-1">
                        <SketchArrowRight />
                      </div>
                      <div className="lg:hidden py-0.5">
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
