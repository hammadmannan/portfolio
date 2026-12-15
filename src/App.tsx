import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AiAssistantDrawer } from './components/AiAssistantDrawer';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [aiOpen, setAiOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
          style={{
            backgroundColor: 'var(--accent)',
            color: 'var(--accent-contrast)',
          }}
        >
          Skip to main content
        </a>

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenAi={() => setAiOpen(true)}
        />

        <main id="main-content" className="flex-1">
          <Hero onOpenAi={() => setAiOpen(true)} />
          <ProjectsSection />
          <ExperienceSection />
          <TechStackSection />
          <ContactSection />
        </main>

        <Footer />

        <AiAssistantDrawer
          isOpen={aiOpen}
          onOpen={() => setAiOpen(true)}
          onClose={() => setAiOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
