import { RevealSection } from '../../components/RevealSection';
import { HandDrawnUnderline } from '../../components/decorations/Decorations';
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
  { id: '01', title: 'Intelligence & Computing', icon: 'intelligence', description: 'AI, machine learning, algorithms, computational methods, and intelligent systems.' },
  { id: '02', title: 'Software & Systems', icon: 'software', description: 'Software, infrastructure, and unconventional approaches to building digital systems.' },
  { id: '03', title: 'Automation & Workflows', icon: 'automation', description: 'Simpler, smarter, more practical ways of making everyday processes work.' },
  { id: '04', title: 'Hardware & Physical Computing', icon: 'hardware', description: 'Electronics, connected devices, and small-scale hardware experiments.' },
  { id: '05', title: 'Data & Experimental Science', icon: 'science', description: 'Data, simulations, computational models, and practical scientific questions.' },
  { id: '06', title: 'Creative & Interdisciplinary', icon: 'creative', description: 'Combining ideas and tools from different disciplines to explore unusual possibilities.' },
];

export default function ResearchDomains() {
  return (
    <RevealSection>
      <section id="research-domains" aria-labelledby="research-domains-heading" className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-20 border-t border-[#E4E7EB]">

        {/* Header */}
        <div className="mb-8 sm:mb-10 max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-4 h-px bg-[#2684FF]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9099A6]">
              Research Domains
            </span>
          </div>
          <h2 id="research-domains-heading" className="text-[1.55rem] sm:text-[1.9rem] font-bold text-[#1E2432] tracking-tight leading-snug">
            What we&apos;re{' '}
            <span className="relative inline-block font-sketch text-[#2684FF] text-[1.1em] leading-none">
              curious about.
              <span className="block absolute left-0 right-0 -bottom-1">
                <HandDrawnUnderline className="w-full h-2.5" />
              </span>
            </span>
          </h2>
          <p className="mt-4 text-[1rem] sm:text-[1.0625rem] text-[#5A6270] leading-[1.8]">
            Our curiosity isn&apos;t limited to a single discipline. We explore wherever ideas lead us.
          </p>
        </div>

        {/* Domain cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {domains.map((domain) => (
            <article
              key={domain.id}
              className="group relative flex flex-col bg-white border border-[#E8ECF0] rounded-2xl p-6 hover:border-[#2684FF]/50 hover:shadow-lg transition-all duration-300"
            >
              {/* Domain number */}
              <span
                className="absolute top-5 right-5 font-sketch text-3xl font-bold text-[#EDF0F4] group-hover:text-[#2684FF]/15 transition-colors select-none"
                aria-hidden="true"
              >
                {domain.id}
              </span>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-[#EDF5FF] flex items-center justify-center mb-5 group-hover:bg-[#2684FF]/10 transition-colors duration-300">
                <DomainIcon type={domain.icon} />
              </div>

              <h3 className="text-[1rem] font-semibold text-[#1E2432] mb-2 pr-6">{domain.title}</h3>
              <p className="text-[0.9375rem] text-[#5A6270] leading-[1.8]">{domain.description}</p>
            </article>
          ))}
        </div>

        {/* Footer note */}
        <p className="mt-7 font-sketch text-[#2684FF] text-xl font-bold opacity-70">
          Not boundaries — just starting points.
        </p>

      </section>
    </RevealSection>
  );
}
