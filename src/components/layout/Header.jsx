import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ElseoddLogo } from '../branding/ElseoddLogo';
import { NavActiveUnderline } from '../decorations/Decorations';
import { NAV_ITEMS } from '../../data/navigation';
export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (path) => {

    setMobileMenuOpen(false);
  };

  const { pathname: currentRoute } = useLocation();
  useEffect(() => setMobileMenuOpen(false), [currentRoute]);
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E4E7EB]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Left: Primary Hand-Drawn Logo */}
        <Link
          to="/"
          onClick={() => handleNavClick('/')}
          className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] focus-visible:ring-offset-2 rounded-md py-1"
          aria-label="elseodd.com Home"
        >
          <ElseoddLogo className="h-8 sm:h-10 w-auto" />
        </Link>

        {/* Right: Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end
                onClick={() => handleNavClick(item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-1.5 text-[15px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] focus-visible:ring-offset-4 rounded ${
                  isActive
                    ? 'text-[#252B39]'
                    : 'text-[#747985] hover:text-[#252B39]'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  {item.label}
                </span>
                {isActive ? (
                  <span className="block absolute left-0 right-0 -bottom-1">
                    <NavActiveUnderline />
                  </span>
                ) : (
                  <span
                    className="nav-hover-line block absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#2684FF]/60 rounded-full"
                    aria-hidden="true"
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden p-2.5 -mr-2 text-[#252B39] hover:text-[#2684FF] rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF]"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? (
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" aria-hidden="true">
              <path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" aria-hidden="true">
              <path d="M4 7 C9 6.5 15 7.2 20 6.8 M4 12.2 C10 11.8 15 12.4 20 12 M4 17.5 C9 17.2 15 17.8 20 17.2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="md:hidden bg-white border-t border-[#E4E7EB] px-5 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end
                onClick={() => handleNavClick(item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-left text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EDF5FF] text-[#2684FF]'
                    : 'text-[#252B39] hover:bg-[#F8FAFC]'
                }`}
              >
                <span>{item.label}</span>
                {item.soon && (
                  <span className="text-xs font-normal text-[#747985] px-2 py-0.5 rounded-full border border-[#E4E7EB] bg-white">
                    Soon
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      )}
    </header>
  );
};