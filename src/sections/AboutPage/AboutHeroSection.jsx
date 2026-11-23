import React from 'react';
import { Link } from 'react-router-dom';
import { RevealSection } from '../../components/RevealSection';
import { HandDrawnUnderline, VerticalBlueAccent, SketchArrowRight, SketchArrowDown } from '../../components/decorations/Decorations';
import { HeroLabSketch, AboutFlaskSketch, OpenNotebookSketch } from '../../components/illustrations/Illustrations';
import { IconResearch, IconExperiment, IconBodge, IconBuild, IconQuestion, IconExplore, IconLearn, IconIterate, IconIndependent, IconSmallScale, IconOpenEnded } from '../../components/icons/Icons';

export default function AboutHeroSection() {





  return (
<section className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 pb-14 sm:pt-20 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-8 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#747985]">
              ABOUT THE LAB
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#252B39] leading-[1.16]">
              A curiosity-driven research &amp;{' '}
              <span className="text-[#2684FF] font-sketch font-bold text-[1.22em] leading-none tracking-normal">
                experiment
              </span>{' '}
              lab.
            </h1>
            <p className="text-lg sm:text-[19px] text-[#747985] leading-relaxed max-w-xl">
              Exploring odd ideas, testing possibilities, and building small things that work.
            </p>
          </div>

          <div className="md:col-span-4 flex justify-center md:justify-end">
            <AboutFlaskSketch />
          </div>
        </div>
      </section>
  );
}
