import dynamic from 'next/dynamic';
import { Preloader } from '@/features/preloader/Preloader';
import { FloatingNav } from '@/components/layout/FloatingNav';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { HeroSection } from '@/features/hero/HeroSection';
import { AboutSection } from '@/features/about/AboutSection';
import { EducationSection } from '@/features/education/EducationSection';
import { NeuralSkillsSection } from '@/features/skills/NeuralSkillsSection';
import { ProjectsSection } from '@/features/projects/ProjectsSection';
import { ResearchSection } from '@/features/research/ResearchSection';
import { AchievementsSection } from '@/features/achievements/AchievementsSection';
import { GitHubSection } from '@/features/github/GitHubSection';
import { ChessRoomSection } from '@/features/chess/ChessRoomSection';
import { ContactSection } from '@/features/contact/ContactSection';
import { GuidedTourController } from '@/features/tour/GuidedTourController';

const LabCanvas = dynamic(
  () => import('@/components/three/LabCanvas').then((m) => m.LabCanvas),
  { ssr: false }
);

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-lab-bg text-lab-text">
      {/* Persistent 3D AI Research Laboratory Background */}
      <LabCanvas />

      {/* First-Entry Prologue & Cursor */}
      <Preloader />
      <CustomCursor />

      {/* Floating Glassmorphism Navigation */}
      <FloatingNav />

      {/* Guided Voiceover Tour Controller */}
      <GuidedTourController />

      {/* Semantic HTML Laboratory Chambers */}
      <main className="relative z-10 pb-24 md:pb-0">
        <HeroSection />
        <div className="lab-divider mx-auto max-w-6xl opacity-40" />
        <AboutSection />
        <EducationSection />
        <NeuralSkillsSection />
        <ProjectsSection />
        <ResearchSection />
        <AchievementsSection />
        <GitHubSection />
        <ContactSection />
        <ChessRoomSection />
      </main>
    </div>
  );
}
