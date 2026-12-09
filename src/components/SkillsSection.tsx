import { useState } from 'react';
import { SKILL_CATEGORIES, SKILLS, type SkillItem } from '../data/portfolioData';

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'web' | 'ai' | 'additional'>('all');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILLS[0]);

  const filteredSkills =
    activeCategory === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  const groupedCategories: Array<{
    key: 'web' | 'ai' | 'additional';
    title: string;
    subtitle: string;
  }> = [
    {
      key: 'web',
      title: 'Web Development',
      subtitle: 'Front-end craft, WordPress systems, and responsive execution',
    },
    {
      key: 'ai',
      title: 'AI & Prompt Engineering',
      subtitle: 'Structured prompting, generative workflows, and AI integration',
    },
    {
      key: 'additional',
      title: 'Additional Interests',
      subtitle: 'Supporting research, visual design, and machine learning focus',
    },
  ];

  const visibleGroups =
    activeCategory === 'all'
      ? groupedCategories
      : groupedCategories.filter((group) => group.key === activeCategory);

  return (
    <section
      id="skills"
      className="bg-[#151518] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#D92332]">
              03 · TECHNICAL SKILLS
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Core Capabilities &amp;{' '}
              <span className="text-[#D92332]">Growing Toolkit.</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A6A6AA]">
              Explore my technical skill areas across web development, WordPress, and
              AI prompt engineering. Select any capability to view how I apply it.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5 rounded-sm border border-white/10 bg-[#0B0B0D] p-1.5"
          >
            {SKILL_CATEGORIES.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(tab.id);
                    const nextList =
                      tab.id === 'all'
                        ? SKILLS
                        : SKILLS.filter((item) => item.category === tab.id);
                    if (nextList.length > 0 && !nextList.some((s) => s.name === selectedSkill.name)) {
                      setSelectedSkill(nextList[0]);
                    }
                  }}
                  className={`min-h-10 whitespace-nowrap rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                    isActive
                      ? 'bg-[#D92332] text-white'
                      : 'text-[#A6A6AA] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Skill Focus Bar */}
        <div className="mt-10 flex flex-col justify-between gap-4 rounded-sm border border-white/10 bg-[#0B0B0D] p-5 sm:flex-row sm:items-center sm:px-7">
          <div>
            <p className="font-mono text-xs font-medium text-[#D92332]">
              SELECTED CAPABILITY
            </p>
            <p className="font-display mt-1 text-xl font-bold text-white">
              {selectedSkill.name}
            </p>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-[#E6E6E8]">
            {selectedSkill.focusNote}
          </p>
        </div>

        {/* Categorized Light Grey Cards */}
        <div
          className={`mt-8 grid grid-cols-1 gap-6 ${
            visibleGroups.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-3'
          }`}
        >
          {visibleGroups.map((group) => {
            const items = filteredSkills.filter((s) => s.category === group.key);
            return (
              <div
                key={group.key}
                className="flex flex-col justify-between rounded-sm bg-[#E6E6E8] p-6 text-[#0B0B0D] sm:p-7"
              >
                <div>
                  <div className="border-b border-[#0B0B0D]/15 pb-4">
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#0B0B0D]">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#3F3F46]">{group.subtitle}</p>
                  </div>

                  {/* Interactive Skill Matrix (Clean Unboxed Rows, No Fake Percentages) */}
                  <ul className="mt-4 divide-y divide-[#0B0B0D]/10">
                    {items.map((skill) => {
                      const isSelected = selectedSkill.name === skill.name;
                      return (
                        <li key={skill.name}>
                          <button
                            type="button"
                            onClick={() => setSelectedSkill(skill)}
                            className={`flex min-h-11 w-full items-center justify-between gap-3 px-2 py-2.5 text-left transition-colors duration-150 ${
                              isSelected
                                ? 'bg-white font-semibold text-[#0B0B0D]'
                                : 'text-[#18181B] hover:bg-white/60'
                            }`}
                          >
                            <span className="text-sm sm:text-[15px]">{skill.name}</span>
                            <span
                              className={`font-mono text-xs transition-colors ${
                                isSelected ? 'text-[#D92332]' : 'text-[#52525B]'
                              }`}
                            >
                              {isSelected ? 'Active' : 'Inspect'}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#0B0B0D]/15 pt-4 text-xs text-[#52525B]">
                  <span className="font-mono font-medium text-[#D92332]">
                    {items.length}
                  </span>{' '}
                  {items.length === 1 ? 'skill' : 'skills'} in {group.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
