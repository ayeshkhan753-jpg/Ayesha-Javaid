import { ArrowDownRight, ArrowRight, Globe, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { PortraitPlaceholder } from './PortraitPlaceholder';

interface HeroSectionProps {
  portraitPreview: string | null;
  onPortraitPreviewChange: (url: string | null) => void;
  onCollaborateClick: () => void;
}

export function HeroSection({
  portraitPreview,
  onPortraitPreviewChange,
  onCollaborateClick,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0B0B0D] py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Subtle Architectural Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            {/* Unboxed Role Line (Zero-Pill Discipline) */}
            <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium tracking-wide text-[#E6E6E8]">
              <span>{PROFILE.titles[0]}</span>
              <span className="text-[#D92332]" aria-hidden="true">
                ·
              </span>
              <span>{PROFILE.titles[1]}</span>
              <span className="text-[#D92332]" aria-hidden="true">
                ·
              </span>
              <span>{PROFILE.titles[2]}</span>
            </div>

            {/* Dominant Display Headline */}
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
              Building <span className="text-[#D92332]">Digital Experiences</span>.{' '}
              Exploring the <span className="text-[#D92332]">Future of AI</span>.
            </h1>

            {/* Supporting Introduction */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A6A6AA] sm:text-lg">
              I&apos;m <span className="font-semibold text-white">Ayesha Javaid</span> — a
              Web Developer and AI Prompt Engineer passionate about creating modern
              websites and intelligent digital solutions.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-sm bg-[#D92332] px-7 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#B81C29]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onCollaborateClick}
                className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-sm border border-[#E6E6E8]/30 bg-[#151518] px-7 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#D92332] hover:bg-[#1E1E22]"
              >
                <span>Let&apos;s Collaborate</span>
                <ArrowRight className="h-4 w-4 text-[#D92332]" />
              </button>
            </div>

            {/* Availability & Location Line */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-[#A6A6AA]">
              <span className="font-medium text-[#E6E6E8]">
                Open to Remote Opportunities &amp; Collaborations.
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#D92332]" />
                <span>{PROFILE.location}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-4 w-4 text-[#D92332]" />
                <span>International Remote Projects</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column: Clearly Labeled Portrait Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex lg:col-span-5"
          >
            <PortraitPlaceholder
              previewUrl={portraitPreview}
              onUploadPreview={onPortraitPreviewChange}
              variant="dark"
              caption="Reserved for Ayesha Javaid's official studio photograph. Upload a local photo to preview the framing."
              aspectClass="aspect-[3/4] lg:aspect-auto lg:min-h-[500px] lg:h-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
