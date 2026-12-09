import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onCollaborateClick: () => void;
}

export function Navbar({ onCollaborateClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setActiveHash(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0B0D]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-18 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          className="font-display shrink-0 whitespace-nowrap text-xl font-bold tracking-tight text-white transition-colors hover:text-[#E6E6E8]"
        >
          {PROFILE.fullName}
          <span className="text-[#D92332]" aria-hidden="true">
            .
          </span>
        </a>

        {/* Zone 2: Clean Single-line Text Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`group relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-[#A6A6AA] hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#D92332] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Red CTA + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onCollaborateClick();
            }}
            className="hidden shrink-0 whitespace-nowrap rounded-sm bg-[#D92332] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#B81C29] sm:inline-flex"
          >
            Let&apos;s Collaborate
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-[#151518] text-white transition-colors hover:border-[#D92332] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#0B0B0D] px-4 py-5 sm:px-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`flex min-h-11 items-center justify-between border-b border-white/5 px-2 py-2.5 text-base font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-[#A6A6AA] hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="text-xs font-medium text-[#D92332]">Active</span>
                  )}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onCollaborateClick();
              }}
              className="mt-4 flex min-h-11 items-center justify-center rounded-sm bg-[#D92332] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B81C29]"
            >
              Let&apos;s Collaborate
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
