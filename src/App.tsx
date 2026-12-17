import { ScientificBackground } from '@/components/visuals/ScientificBackground';
import { Navigation } from '@/components/Navigation';
import { IntroSection } from '@/components/sections/IntroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { EducationSection } from '@/components/sections/EducationSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { AdditionalExperienceSection } from '@/components/sections/AdditionalExperienceSection';
import { ResearchSection } from '@/components/sections/ResearchSection';
import { VolunteerSection } from '@/components/sections/VolunteerSection';
import { PublicationsSection } from '@/components/sections/PublicationsSection';
import { CertificationsSection } from '@/components/sections/CertificationsSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ContactSection } from '@/components/sections/ContactSection';

function App() {
  return (
    <div className="relative min-h-screen bg-navy text-warm-white">
      <ScientificBackground />
      <Navigation />
      <main className="relative z-10">
        <IntroSection />
        <AboutSection />
        <EducationSection />
        <ExperienceSection />
        <AdditionalExperienceSection />
        <ResearchSection />
        <VolunteerSection />
        <PublicationsSection />
        <CertificationsSection />
        <SkillsSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
