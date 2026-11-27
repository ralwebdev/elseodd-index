import { Link, useLocation } from 'react-router-dom';
import { ElseoddLogo } from '../branding/ElseoddLogo';
export const Footer = () => {
 const { pathname: currentRoute } = useLocation();
 return (
  <footer className="border-t border-[#E4E7EB] bg-white">
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
      <div className="space-y-2.5">
        <Link to="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] rounded"
          aria-label="elseodd.com Home"
        >
          <ElseoddLogo className="h-7 w-auto" />
        </Link>
        <p className="text-sm text-[#747985]">
          Independent research, experiments and creative bodging.
        </p>
      </div>

      <nav aria-label="Footer Navigation" className="flex items-center gap-6">
        <Link to="/"
          className={`text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] rounded px-1 py-0.5 ${
            currentRoute === '/'
              ? 'text-[#2684FF]'
              : 'text-[#747985] hover:text-[#252B39]'
          }`}
        >
          Home
        </Link>
        <Link to="/about"
          className={`text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] rounded px-1 py-0.5 ${
            currentRoute === '/about'
              ? 'text-[#2684FF]'
              : 'text-[#747985] hover:text-[#252B39]'
          }`}
        >
          About
        </Link>
        <Link to="/contact"
          className={`text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] rounded px-1 py-0.5 ${
            currentRoute === '/contact' ? 'text-[#2684FF]' : 'text-[#747985] hover:text-[#252B39]'
          }`}
        >
          Contact
        </Link>
      </nav>
    </div>
  </footer>
);
};