import { useState } from 'react';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { StackSection } from './components/StackSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { useGitHubStats } from './hooks/useGitHubStats';
import type { ProjectCaseStudy } from './data/portfolio';

export default function App() {
  const github = useGitHubStats();
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(
    null
  );

  return (
    <div className="min-h-screen bg-[#060608] text-[#F4F4F5]">
      <TopNav />

      <main>
        <HeroSection
          avatarUrl={github.avatarUrl}
          publicRepos={github.publicRepos}
        />

        <ProjectsSection
          liveRepos={github.repos}
          onSelectProject={setSelectedProject}
        />

        <ArchitectureSection />

        <StackSection />

        <ContactSection />
      </main>

      <Footer />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
