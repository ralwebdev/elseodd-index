import React from 'react';
import { Link } from 'react-router-dom';
import { RevealSection } from '../../components/RevealSection';
import { HandDrawnUnderline, VerticalBlueAccent, SketchArrowRight, SketchArrowDown } from '../../components/decorations/Decorations';
import { HeroLabSketch, AboutFlaskSketch, OpenNotebookSketch } from '../../components/illustrations/Illustrations';
import { IconResearch, IconExperiment, IconBodge, IconBuild, IconQuestion, IconExplore, IconLearn, IconIterate, IconIndependent, IconSmallScale, IconOpenEnded } from '../../components/icons/Icons';

export default function PhilosophySection() {





  return (
<RevealSection>
        <section className="border-t border-[#E4E7EB] bg-[#F8FAFC]/60 py-14 sm:py-20">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#252B39] leading-snug tracking-tight">
              Not everything needs a business case. Sometimes,{' '}
              <span className="relative inline-block text-[#2684FF] font-sketch font-bold text-[1.25em] leading-none tracking-normal">
                curiosity is enough.
                <span className="block absolute left-0 right-0 -bottom-1.5">
                  <HandDrawnUnderline className="w-full h-2.5" />
                </span>
              </span>
            </h2>

            <div className="mt-8 space-y-5 text-[16px] sm:text-[17px] text-[#252B39]/90 leading-relaxed">
              <p>
                elseodd.com is an independent lab for curious research, creative bodging, and small-scale experiments â€” turning odd ideas into working workflows and prototypes.
              </p>
              <p className="text-[#747985]">
                We explore ideas because they are interesting, challenging, unusual, or simply worth trying. Some experiments become useful tools, some lead to new questions, and others teach us what doesn&apos;t work.
              </p>
              <p className="font-medium text-[#252B39]">
                The objective is to explore, experiment, build, and learn.
              </p>
            </div>
          </div>
        </section>
      </RevealSection>
  );
}

