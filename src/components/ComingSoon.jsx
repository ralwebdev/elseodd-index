import { Link } from 'react-router-dom';
import { IconExperiment, IconResearch, IconBuild } from './icons/Icons';
export const ComingSoon = ({ section }) => {
  const sectionConfig = {
    '/experiments': {
      label: 'EXPERIMENTS',
      title: 'Small-scale experiments, coming soon.',
      description:
        'This section will hold hands-on tests, quick trials, and odd ideas we have tried on the workbench — including what worked and what did not.',
      icon: <IconExperiment />,
    },
    '/research': {
      label: 'RESEARCH',
      title: 'Curiosity-driven research notes, coming soon.',
      description:
        'Deep dives, open questions, and structured notes from exploring unusual problems will be published here once ready.',
      icon: <IconResearch />,
    },
    '/builds': {
      label: 'BUILDS',
      title: 'Practical prototypes and workflows, coming soon.',
      description:
        'Small tools, improvised workflows, and working prototypes that emerge from our experiments will live here.',
      icon: <IconBuild />,
    },
  };

  const info = sectionConfig[section] || sectionConfig['/experiments'];

  return (
    <section className="max-w-3xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <div className="border-[1.5px] border-dashed border-[#CBD5E1] rounded-2xl p-8 sm:p-14 bg-[#F8FAFC]/50 notebook-dots">
        <div className="bg-white/95 rounded-xl p-6 sm:p-8 border border-[#E4E7EB]/80">
          <div className="flex items-center gap-3 mb-5">
            {info.icon}
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2684FF] bg-[#EDF5FF] px-3 py-1 rounded-full">
              {info.label} · Coming Soon
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-[#252B39] tracking-tight">
            {info.title}
          </h1>

          <p className="text-[#747985] text-[15px] sm:text-base mt-3 leading-relaxed">
            {info.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-8 pt-6 border-t border-[#E4E7EB]">
            <Link to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2684FF] hover:text-[#1A73E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] rounded px-1 py-0.5"
            >
              <span aria-hidden="true">←</span>
              <span>Back to Home</span>
            </Link>
            <span className="text-[#E4E7EB]" aria-hidden="true">|</span>
            <Link to="/about"
              className="text-sm font-medium text-[#252B39] hover:text-[#2684FF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] rounded px-1 py-0.5"
            >
              Read About the Lab
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};