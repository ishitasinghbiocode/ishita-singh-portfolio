import { ScientificBackground } from '@/components/visuals/ScientificBackground';
import { Navigation } from '@/components/Navigation';
import { IntroSection } from '@/components/sections/IntroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { EducationSection } from '@/components/sections/EducationSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ResearchSection } from '@/components/sections/ResearchSection';
import { VolunteerSection } from '@/components/sections/VolunteerSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ContactSection } from '@/components/sections/ContactSection';

function App() {
  return (
    <div className="relative min-h-screen bg-navy text-warm-white">
      {/* Fixed environmental background */}
      <ScientificBackground />

      {/* Navigation */}
      <Navigation />

      {/* Content — z-10 to sit above background */}
      <main className="relative z-10">
        <IntroSection />
        <AboutSection />
        <EducationSection />
        <ExperienceSection />
        <ResearchSection />
        <VolunteerSection />
        <SkillsSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
