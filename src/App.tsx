import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AmbientBackground } from './components/AmbientBackground';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { GenAISection } from './components/GenAISection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { TechMarquee } from './components/TechMarquee';

export function App() {
  const [loaded, setLoaded] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('ac-portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ac-portfolio-theme', theme);
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden text-[var(--text-primary)]">
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}

      <AmbientBackground />
      <CustomCursor />

      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main>
        <HeroSection />
        <TechMarquee />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <GenAISection />
        <CertificatesSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
