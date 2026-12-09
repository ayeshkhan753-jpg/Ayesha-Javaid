import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B0B0D] py-12 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          {/* Identity & Tagline */}
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-white">
              {PROFILE.fullName}
              <span className="text-[#D92332]" aria-hidden="true">
                .
              </span>
            </p>
            <p className="mt-2 text-sm text-[#E6E6E8]">
              {PROFILE.titles.join(' | ')}
            </p>
            <p className="mt-2 font-mono text-xs tracking-wide text-[#D92332]">
              &ldquo;{PROFILE.tagline}&rdquo;
            </p>
          </div>

          {/* Quick Navigation */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#A6A6AA]"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 items-center gap-2 rounded-sm border border-white/15 bg-[#151518] px-3.5 text-xs font-medium text-white transition-colors hover:border-[#D92332] hover:text-[#D92332]"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 items-center gap-2 rounded-sm border border-white/15 bg-[#151518] px-3.5 text-xs font-medium text-white transition-colors hover:border-[#D92332] hover:text-[#D92332]"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="inline-flex h-10 items-center gap-2 rounded-sm border border-white/15 bg-[#151518] px-3.5 text-xs font-medium text-white transition-colors hover:border-[#D92332] hover:text-[#D92332]"
            >
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-[#A6A6AA] sm:flex-row sm:items-center">
          <p>&copy; 2026 {PROFILE.fullName}. All Rights Reserved.</p>
          <p>
            {PROFILE.location} · {PROFILE.workPreference}
          </p>
        </div>
      </div>
    </footer>
  );
}
