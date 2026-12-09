import { PROFILE } from '../data/portfolioData';

export function IntroSection() {
  return (
    <section className="border-y border-[#0B0B0D]/10 bg-[#E6E6E8] py-16 text-[#0B0B0D] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-wider text-[#D92332]">
              01 · PROFESSIONAL INTRODUCTION
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0B0B0D] sm:text-4xl">
              Turning Ideas Into{' '}
              <span className="text-[#D92332]">Digital Experiences.</span>
            </h2>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-[#27272A] lg:col-span-7">
            <p>
              With a foundation in <strong className="font-semibold text-[#0B0B0D]">Computer Science</strong>,
              I approach web development and artificial intelligence with both structural
              discipline and creative curiosity. My focus lies in building modern,
              responsive websites, customizing WordPress experiences, and applying
              structured prompt engineering to create practical digital solutions.
            </p>
            <p>
              Rather than chasing short-lived trends, I prioritize clarity, usability,
              and thoughtful problem-solving—combining clean frontend execution with
              modern AI tools so websites and digital workflows feel intuitive for the
              people who use them every day.
            </p>
            <p>
              Every project is an opportunity to learn deeply, refine craft, and
              deliver reliable work for teams and collaborators across borders.
            </p>
          </div>
        </div>

        {/* Clean 3-Column Editorial Fact Strip (Hairline Dividers, Zero Pills) */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#0B0B0D]/15 pt-10 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#52525B]">
              ACADEMIC BACKGROUND
            </p>
            <p className="font-display mt-2 text-lg font-semibold text-[#0B0B0D]">
              BS Computer Science
            </p>
            <p className="mt-1 text-sm text-[#3F3F46]">
              Core grounding in computing principles, software logic, and web systems.
            </p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-wide text-[#52525B]">
              CORE PRACTICE
            </p>
            <p className="font-display mt-2 text-lg font-semibold text-[#0B0B0D]">
              Web &amp; <span className="text-[#D92332]">AI Prompt Engineering</span>
            </p>
            <p className="mt-1 text-sm text-[#3F3F46]">
              Bridging responsive web interfaces, WordPress, and applied AI tools.
            </p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-wide text-[#52525B]">
              WORK PREFERENCE
            </p>
            <p className="font-display mt-2 text-lg font-semibold text-[#0B0B0D]">
              {PROFILE.workPreference}
            </p>
            <p className="mt-1 text-sm text-[#3F3F46]">
              Based in {PROFILE.location}, collaborating remotely with global clients.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
