import { RevealSection } from '../../components/RevealSection';
import { HandDrawnUnderline, SketchArrowRight } from '../../components/decorations/Decorations';
import { IconExperiment, IconLearn } from '../../components/icons/Icons';

const iconPaths = {
  intelligence: <><path d="M20 33V11 M20 13C15 6 9 10 10 15C5 17 7 23 10 24C8 29 13 33 20 30 M20 13C25 6 31 10 30 15C35 17 33 23 30 24C32 29 27 33 20 30" /><path d="M10 17C14 16 16 18 16 21 M30 17C26 16 24 18 24 21 M13 27C15 25 17 25 20 26 M27 27C25 25 23 25 20 26" stroke="#2684FF" /></>,
  software: <><path d="M14 12L6 20L14 28 M26 12L34 20L26 28" /><path d="M23 8L17 32" stroke="#2684FF" /></>,
  automation: <><rect x="4" y="15" width="9" height="10" rx="2" /><rect x="27" y="5" width="9" height="10" rx="2" /><rect x="27" y="25" width="9" height="10" rx="2" /><path d="M13 20H20C23 20 23 10 27 10 M20 20C23 20 23 30 27 30" stroke="#2684FF" /></>,
  hardware: <><rect x="10" y="10" width="20" height="20" rx="3" /><path d="M15 4V10 M20 4V10 M25 4V10 M15 30V36 M20 30V36 M25 30V36 M4 15H10 M4 20H10 M4 25H10 M30 15H36 M30 20H36 M30 25H36" /><rect x="16" y="16" width="8" height="8" rx="1" stroke="#2684FF" /></>,
};

function DomainIcon({ type }) {
  if (type === 'science') return <IconExperiment />;
  if (type === 'creative') return <IconLearn />;
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9 sketch-icon-hover" aria-hidden="true" stroke="#252B39" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {iconPaths[type]}
    </svg>
  );
}

const domains = [
  { id: '01', title: 'Intelligence & Computing', icon: 'intelligence', description: 'Exploring artificial intelligence, machine learning, algorithms, computational methods, and intelligent systems.' },
  { id: '02', title: 'Software & Systems', icon: 'software', description: 'Exploring software, computing infrastructure, and unconventional approaches to building digital systems.' },
  { id: '03', title: 'Automation & Workflows', icon: 'automation', description: 'Experimenting with simpler, smarter, and more practical ways of making everyday processes work.' },
  { id: '04', title: 'Hardware & Physical Computing', icon: 'hardware', description: 'Bridging the digital and physical worlds through electronics, connected devices, and small-scale hardware experiments.' },
  { id: '05', title: 'Data & Experimental Science', icon: 'science', description: 'Exploring data, computational models, simulations, and practical scientific questions through experimentation.' },
  { id: '06', title: 'Creative & Interdisciplinary Exploration', icon: 'creative', description: 'Combining ideas, tools, and technologies from different disciplines to explore unusual possibilities and build unconventional solutions.' },
];

export default function ResearchDomains() {
  return (
    <RevealSection>
      <section id="research-domains" aria-labelledby="research-domains-heading" className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-20 border-t border-[#E4E7EB]">
        <div className="mb-8 sm:mb-12 max-w-2xl">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-4 h-0.5 bg-[#2684FF] rounded-full" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#747985]">Research Domains</p>
          </div>
          <h2 id="research-domains-heading" className="text-[1.6rem] sm:text-[1.9rem] font-bold text-[#252B39] tracking-tight leading-snug">
            What we're <span className="relative inline-block font-sketch text-[#2684FF] text-[1.1em]">curious about.<span className="block absolute left-0 right-0 -bottom-1.5"><HandDrawnUnderline className="w-full h-2.5" /></span></span>
          </h2>
          <p className="mt-3 text-[16px] sm:text-[17px] text-[#747985] leading-[1.75] max-w-lg">Our curiosity isn't limited to a single discipline. We explore technologies, systems, and unconventional ideas wherever they lead us.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {domains.map((domain) => (
            <article key={domain.id} className="group relative flex flex-col bg-white border border-[#E4E7EB] rounded-2xl p-6 sm:p-7 hover:border-[#2684FF]/40 transition-colors duration-300 motion-reduce:transition-none">
              <span className="absolute top-4 right-5 font-sketch text-3xl font-bold text-[#747985]" aria-label={`Domain ${domain.id}`}>{domain.id}</span>
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#EDF5FF] mb-4 sm:mb-5"><DomainIcon type={domain.icon} /></div>
              <h3 className="text-[1.05rem] font-semibold text-[#252B39] mb-2">{domain.title}</h3>
              <p className="text-[15px] sm:text-[16px] text-[#747985] leading-[1.75]">{domain.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-7 flex items-center gap-3 text-[#2684FF]">
          <SketchArrowRight />
          <p className="font-sketch text-3xl font-bold">Not boundaries, just starting points.</p>
        </div>
      </section>
    </RevealSection>
  );
}
