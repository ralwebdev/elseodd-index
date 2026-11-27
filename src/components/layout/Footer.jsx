import { Link, useLocation } from 'react-router-dom';
import { ElseoddLogo } from '../branding/ElseoddLogo';

export const Footer = () => {
  const { pathname: currentRoute } = useLocation();
  return (
    <footer className="border-t border-[#E4E7EB] bg-white">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-8 sm:pt-12 sm:pb-10">

        {/* Top row: logo + tagline | nav links */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <Link
              to="/"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] rounded"
              aria-label="elseodd.com Home"
            >
              <ElseoddLogo className="h-7 w-auto" />
            </Link>
            <p className="text-sm text-[#747985] leading-relaxed">
              Independent research, experiments and creative bodging.
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex items-center gap-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] rounded px-1 py-0.5 ${
                currentRoute === '/' ? 'text-[#2684FF]' : 'text-[#747985] hover:text-[#252B39]'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] rounded px-1 py-0.5 ${
                currentRoute === '/about' ? 'text-[#2684FF]' : 'text-[#747985] hover:text-[#252B39]'
              }`}
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] rounded px-1 py-0.5 ${
                currentRoute === '/contact' ? 'text-[#2684FF]' : 'text-[#747985] hover:text-[#252B39]'
              }`}
            >
              Contact
            </Link>
          </nav>
        </div>

        {/* Divider */}
        <div className="mt-8 border-t border-[#F1F4F8]" />

        {/* Bottom row: email (left) | copyright (right) */}
        <div className="mt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <a
            href="mailto:contact@elseodd.com"
            className="group inline-flex items-center gap-2 text-sm text-[#747985] hover:text-[#2684FF] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] rounded"
            aria-label="Send email to contact@elseodd.com"
          >
            {/* Mail icon */}
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="w-4 h-4 shrink-0 text-[#2684FF] opacity-70 group-hover:opacity-100 transition-opacity"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
              <path d="M2 7 L10 12 L18 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-medium">contact@elseodd.com</span>
          </a>

          <p className="text-xs text-[#B0B7C3]">
            © {new Date().getFullYear()} elseodd.com
          </p>
        </div>

      </div>
    </footer>
  );
};
