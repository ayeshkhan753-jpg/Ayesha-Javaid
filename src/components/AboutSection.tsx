import { PortraitPlaceholder } from './PortraitPlaceholder';

interface AboutSectionProps {
  portraitPreview: string | null;
  onPortraitPreviewChange: (url: string | null) => void;
}

const ABOUT_PILLARS = [
  {
    label: 'Education',
    title: 'BS Computer Science',
    detail:
      'Computer Science graduate applying structured engineering thinking to modern web and AI workflows.',
  },
  {
    label: 'Web Development',
    title: 'Modern & Responsive Craft',
    detail:
      'Building clean, user-friendly websites and WordPress experiences tailored to practical goals.',
  },
  {
    label: 'AI Learning Journey',
    title: 'Prompt Engineering & AI Tools',
    detail:
      'Exploring generative AI, structured prompting, and intelligent workflows that enhance usability.',
  },
  {
    label: 'Professional Values',
    title: 'Continuous Learning & Quality',
    detail:
      'Grounded in curiosity, creativity, honest communication, and problem-solving.',
  },
];

export function AboutSection({
  portraitPreview,
  onPortraitPreviewChange,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      className="bg-white py-16 text-[#0B0B0D] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Matte Frame Portrait Placeholder */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-sm bg-[#E6E6E8] p-4 sm:p-6">
              <PortraitPlaceholder
                previewUrl={portraitPreview}
                onUploadPreview={onPortraitPreviewChange}
                variant="light"
                caption="About section portrait slot for Ayesha Javaid. Shares preview with the hero portrait."
                aspectClass="aspect-[3/4] lg:aspect-auto lg:h-full lg:min-h-[480px]"
              />
            </div>
          </div>

          {/* Right Column: Narrative & Structured Pillars */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-wider text-[#D92332]">
              02 · ABOUT ME
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0B0B0D] sm:text-4xl">
              Behind the Code, There&apos;s a{' '}
              <span className="text-[#D92332]">Continuous Learner.</span>
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#27272A]">
              <p>
                I&apos;m Ayesha Javaid, a Computer Science graduate with a strong
                interest in web development and artificial intelligence.
              </p>
              <p>
                My journey is driven by curiosity, creativity, and a commitment to
                continuous learning.
              </p>
              <p>
                I enjoy exploring modern technologies, experimenting with AI tools,
                improving my development skills, and turning ideas into practical
                digital experiences.
              </p>
              <p className="font-medium text-[#0B0B0D]">
                I believe technology is most valuable when it solves real problems and
                creates meaningful experiences.
              </p>
            </div>

            {/* 4 Clean Pillar Blocks on Light Grey Surface */}
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_PILLARS.map((pillar) => (
                <div
                  key={pillar.label}
                  className="rounded-sm border border-[#0B0B0D]/10 bg-[#E6E6E8]/65 p-5"
                >
                  <p className="text-xs font-semibold tracking-wide text-[#D92332]">
                    {pillar.label}
                  </p>
                  <h3 className="font-display mt-1.5 text-base font-bold text-[#0B0B0D]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3F3F46]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
