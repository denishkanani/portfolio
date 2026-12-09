/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { DEFAULT_PROFILE } from './data/defaultProfile';
import { PortfolioProfile } from './types/portfolio';
import { AmbientSpotlight } from './components/AmbientSpotlight';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeDivider } from './components/MarqueeDivider';
import { WorksSection } from './components/WorksSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { DetailsEditorDrawer } from './components/DetailsEditorDrawer';

const STORAGE_KEY = 'denish_portfolio_profile_v4';

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const [introKey, setIntroKey] = useState(0);

  const [profile, setProfile] = useState<PortfolioProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_PROFILE, ...JSON.parse(saved) };
      }
    } catch {
      // Fallback to default profile
    }
    return DEFAULT_PROFILE;
  });

  // Initialize buttery-smooth Lenis inertial scrolling
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReplayIntro = () => {
    scrollToSection('hero');
    setIntroComplete(false);
    setIntroKey((prev) => prev + 1);
  };

  const handleSaveProfile = (updated: PortfolioProfile) => {
    setProfile(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore quota errors
    }
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050505] text-[#F4F4F5] selection:bg-[#F2B705] selection:text-[#050505]">
        <AmbientSpotlight />

        <IntroCurtain
          key={introKey}
          name={profile.name}
          onComplete={() => setIntroComplete(true)}
        />

        <Navbar brandName={profile.name} onNavigate={scrollToSection} />

        <main className="relative z-10">
          <HeroSection
            profile={profile}
            introComplete={introComplete}
            onNavigate={scrollToSection}
            onOpenEditor={() => setEditorOpen(true)}
          />

          <MarqueeDivider />

          <WorksSection
            githubUsername={profile.githubUsername}
            githubProfileUrl={profile.socials.github}
          />

          <AboutSection
            profile={profile}
            onOpenEditor={() => setEditorOpen(true)}
          />

          <EducationSection education={profile.education} />
        </main>

        <ContactSection
          profile={profile}
          onBackToTop={() => scrollToSection('hero')}
          onOpenEditor={() => setEditorOpen(true)}
          onReplayIntro={handleReplayIntro}
        />

        <DetailsEditorDrawer
          isOpen={editorOpen}
          profile={profile}
          onClose={() => setEditorOpen(false)}
          onSave={handleSaveProfile}
          onReset={handleResetProfile}
        />
      </div>
    </MotionConfig>
  );
}
