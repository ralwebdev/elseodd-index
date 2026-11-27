import { IconExperiment, IconResearch, IconBuild } from '../components/icons/Icons';

const sections = [
  {
    title: 'Experiments',
    description: 'Hands-on tests, quick trials, and odd ideas from the workbench ? including what worked and what did not.',
    icon: <IconExperiment />,
  },
  {
    title: 'Research',
    description: 'Deep dives, open questions, and structured notes from exploring unusual problems.',
    icon: <IconResearch />,
  },
  {
    title: 'Builds',
    description: 'Small tools, improvised workflows, and working prototypes that emerge from our experiments.',
    icon: <IconBuild />,
  },
];

export default function WorkPage() {
  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <div className="max-w-2xl mb-10 sm:mb-14">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2684FF]">From the lab</p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#252B39] mt-3">Work in progress.</h1>
        <p className="text-lg text-[#747985] mt-4 leading-relaxed">
          Experiments, research notes, and small builds from our ongoing explorations, all in one place.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {sections.map((section) => (
          <section key={section.title} className="border-[1.5px] border-dashed border-[#CBD5E1] rounded-2xl p-6 sm:p-8 bg-[#F8FAFC]/50 notebook-dots">
            <div className="bg-white/95 rounded-xl p-5 h-full border border-[#E4E7EB]/80">
              {section.icon}
              <h2 className="text-xl font-bold text-[#252B39] mt-5">{section.title}</h2>
              <p className="text-[#747985] mt-3 leading-relaxed">{section.description}</p>
              <p className="text-sm font-semibold text-[#2684FF] mt-6">Coming soon</p>
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
