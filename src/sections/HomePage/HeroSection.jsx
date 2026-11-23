import React from 'react';
import { Link } from 'react-router-dom';
import { RevealSection } from '../../components/RevealSection';
import { HandDrawnUnderline, VerticalBlueAccent, SketchArrowRight, SketchArrowDown } from '../../components/decorations/Decorations';
import { HeroLabSketch, AboutFlaskSketch, OpenNotebookSketch } from '../../components/illustrations/Illustrations';
import { IconResearch, IconExperiment, IconBodge, IconBuild, IconQuestion, IconExplore, IconLearn, IconIterate, IconIndependent, IconSmallScale, IconOpenEnded } from '../../components/icons/Icons';

export default function HeroSection() {



  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pt-20 sm:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left: Copy & Actions */}
        <div className="lg:col-span-7 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#747985]">
            INDEPENDENT EXPERIMENTAL LAB
          </p>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#252B39] leading-[1.16]">
            Curiosity-Driven Research, Experiments and Creative{' '}
            <span className="relative inline-block text-[#2684FF] font-sketch font-bold text-[1.22em] leading-none tracking-normal px-0.5">
              Bodging.
              <span className="block absolute left-0 right-0 -bottom-2">
                <HandDrawnUnderline className="w-full h-3" />
              </span>
            </span>
          </h1>

          <p className="text-lg sm:text-[19px] text-[#747985] leading-relaxed max-w-xl pt-1">
            Exploring random ideas, running small-scale experiments, improvising workflows, and building practical solutions.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link to="/experiments"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2684FF] text-white font-medium text-[15px] hover:bg-[#1A73E8] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] focus-visible:ring-offset-2"
            >
              <span>Explore Experiments</span>
              <span className="arrow-slide inline-block" aria-hidden="true">→</span>
            </Link>

            <Link to="/about"
              className="inline-flex items-center px-6 py-3 rounded-lg bg-white text-[#252B39] font-medium text-[15px] border-[1.5px] border-[#252B39] hover:bg-[#EDF5FF] hover:border-[#2684FF] hover:text-[#2684FF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] focus-visible:ring-offset-2"
            >
              About the Lab
            </Link>
          </div>
        </div>

        {/* Right: Hand-Drawn Desk Sketch */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <HeroLabSketch />
          <span className="font-sketch text-base text-[#747985] mt-1 tracking-wide select-none">
            fig. 01 — workbench notes
          </span>
        </div>
      </div>
    </section>
  );
}
