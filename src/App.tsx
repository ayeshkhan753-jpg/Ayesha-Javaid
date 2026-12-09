import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { LearningSection } from './components/LearningSection';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  const [portraitPreview, setPortraitPreview] = useState<string | null>(null);
  const [preselectedProjectType, setPreselectedProjectType] = useState('');

  const scrollToContact = (projectType?: string) => {
    if (projectType) {
      setPreselectedProjectType(projectType);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-sm focus:bg-[#D92332] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onCollaborateClick={() => scrollToContact()} />

      <main id="main-content">
        <HeroSection
          portraitPreview={portraitPreview}
          onPortraitPreviewChange={setPortraitPreview}
          onCollaborateClick={() => scrollToContact()}
        />

        <IntroSection />

        <AboutSection
          portraitPreview={portraitPreview}
          onPortraitPreviewChange={setPortraitPreview}
        />

        <SkillsSection />

        <ServicesSection
          onDiscussService={(serviceTitle) => scrollToContact(serviceTitle)}
        />

        <ProjectsSection
          onCollaborateProject={(projectTitle) =>
            scrollToContact(`Similar to ${projectTitle}`)
          }
        />

        <ProcessSection />

        <LearningSection />

        <TestimonialsSection />

        <FaqSection />

        <ContactSection preselectedProjectType={preselectedProjectType} />
      </main>

      <Footer />
    </div>
  );
}
