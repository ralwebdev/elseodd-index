import React from 'react';
import { Link } from 'react-router-dom';
import { RevealSection } from '../../components/RevealSection';
import { HandDrawnUnderline, VerticalBlueAccent, SketchArrowRight, SketchArrowDown } from '../../components/decorations/Decorations';
import { HeroLabSketch, AboutFlaskSketch, OpenNotebookSketch } from '../../components/illustrations/Illustrations';
import { IconResearch, IconExperiment, IconBodge, IconBuild, IconQuestion, IconExplore, IconLearn, IconIterate, IconIndependent, IconSmallScale, IconOpenEnded } from '../../components/icons/Icons';

export default function LatestWorkSection() {



  return (
<RevealSection>
        <section className="bg-[#F8FAFC] border-t border-b border-[#E4E7EB] py-16 sm:py-20">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5">
                  <VerticalBlueAccent />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#252B39] tracking-tight">
                    From the Lab
                  </h2>
                  <p className="text-[#747985] text-[15px] sm:text-base mt-1.5">
                    Notes, experiments and small builds from our ongoing explorations.
                  </p>
                </div>
              </div>

              <Link to="/experiments"
                className="group self-start sm:self-auto inline-flex items-center gap-1.5 text-[15px] font-medium text-[#2684FF] hover:text-[#1A73E8] py-1.5 px-2 -ml-2 sm:ml-0 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF]"
              >
                <span>View All</span>
                <span className="arrow-slide inline-block" aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Honest Empty State — No fabricated experiments */}
            <div className="bg-white rounded-xl border-[1.5px] border-dashed border-[#CBD5E1] p-8 sm:p-12 text-center notebook-dots">
              <div className="max-w-md mx-auto bg-white/95 rounded-lg py-4 px-5">
                <OpenNotebookSketch />
                <h3 className="text-base font-semibold text-[#252B39] mt-4">
                  Lab notebook in progress
                </h3>
                <p className="text-sm sm:text-[15px] text-[#747985] mt-2 leading-relaxed">
                  Early experiments, research notes, and small builds are currently being documented on the workbench and will be published here soon.
                </p>
              </div>
            </div>
          </div>
        </section>
      </RevealSection>
  );
}
