import AboutPage from '../pages/AboutPage';
import { ElseoddLogo } from '../components/branding/ElseoddLogo';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#252B39] selection:bg-[#EDF5FF] selection:text-[#2684FF]">
      <header className="border-b border-[#E4E7EB] bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <a href="/" aria-label="elseodd.com home" className="rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] focus-visible:ring-offset-2">
            <ElseoddLogo className="h-8 sm:h-10 w-auto" />
          </a>
          <a href="mailto:contact@elseodd.com" className="text-sm sm:text-[15px] font-medium text-[#2684FF] hover:text-[#1A73E8] rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] focus-visible:ring-offset-2">
            <span className="sm:hidden">Contact</span>
            <span className="hidden sm:inline">contact@elseodd.com</span>
          </a>
        </div>
      </header>
      <main className="flex-1"><AboutPage /></main>
      <footer className="border-t border-[#E4E7EB] bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-2.5">
          <ElseoddLogo className="h-7 w-auto" />
          <p className="text-sm text-[#747985]">Independent research, experiments and creative bodging.</p>
          <a href="mailto:contact@elseodd.com" className="inline-block text-sm font-medium text-[#2684FF] hover:text-[#1A73E8] rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] focus-visible:ring-offset-2">contact@elseodd.com</a>
        </div>
      </footer>
    </div>
  );
}
