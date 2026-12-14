import React, { useEffect, useState } from 'react';
import { WEDDING_MOODS, WeddingMoodId } from './data/themes';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarriageJourneySection } from './components/MarriageJourneySection';
import { TraditionsSection } from './components/TraditionsSection';
import { TemplateGallery } from './components/TemplateGallery';
import { FeaturesAndSteps } from './components/FeaturesAndSteps';
import { LiveDemoSection } from './components/LiveDemoSection';
import { ComponentsShowcase } from './components/ComponentsShowcase';
import { TestimonialsAndFooter } from './components/TestimonialsAndFooter';
import { BuyModal, TrialModal } from './components/ActionModals';
import { LuxuryBackgroundFX } from './components/LuxuryBackgroundFX';
import { ChariotCursor } from './components/ChariotCursor';

export const App: React.FC = () => {
  const [activeTheme, setActiveTheme] = useState<WeddingMoodId>('darbar');
  const [trialOpen, setTrialOpen] = useState(false);
  const [trialDefaults, setTrialDefaults] = useState<{
    couple: string;
    themeId: WeddingMoodId;
  }>({ couple: 'Aarav & Meera', themeId: 'darbar' });
  const [buyOpen, setBuyOpen] = useState(false);

  const theme = WEDDING_MOODS[activeTheme];

  // Apply dynamic CSS custom properties smoothly across the entire page
  useEffect(() => {
    const root = document.documentElement;
    const c = theme.colors;
    root.style.setProperty('--bg', c.bg);
    root.style.setProperty('--bg-alt', c.bgAlt);
    root.style.setProperty('--surface', c.surface);
    root.style.setProperty('--surface-elev', c.surfaceElev);
    root.style.setProperty('--primary', c.primary);
    root.style.setProperty('--primary-deep', c.primaryDeep);
    root.style.setProperty('--secondary', c.secondary);
    root.style.setProperty('--accent', c.accent);
    root.style.setProperty('--gold', c.gold);
    root.style.setProperty('--gold-soft', c.goldSoft);
    root.style.setProperty('--text', c.text);
    root.style.setProperty('--text-muted', c.textMuted);
    root.style.setProperty('--on-primary', c.onPrimary);
    root.style.setProperty('--border', c.border);
    root.style.setProperty('--hero-glow', c.heroGlow);
  }, [theme]);

  // Bulletproof reveal-on-scroll + HMR/DOM mutation observer
  useEffect(() => {
    const revealInView = () => {
      const triggerY = window.innerHeight * 0.96;
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          el.classList.add('is-visible');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' },
    );

    const observeAll = () => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
        observer.observe(el);
      });
      revealInView();
    };

    observeAll();

    const mutationObserver = new MutationObserver(() => {
      observeAll();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('scroll', revealInView, { passive: true });
    window.addEventListener('resize', revealInView, { passive: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('scroll', revealInView);
      window.removeEventListener('resize', revealInView);
    };
  }, [activeTheme]);

  const openTrial = (initialCouple?: string, themeId?: WeddingMoodId) => {
    setTrialDefaults({
      couple: initialCouple || 'Aarav & Meera',
      themeId: themeId || activeTheme,
    });
    setTrialOpen(true);
  };

  return (
    <div style={{ position: 'relative' }}>
      <ChariotCursor />
      <LuxuryBackgroundFX />

      <Navbar
        activeTheme={activeTheme}
        onSelectTheme={setActiveTheme}
        onOpenTrial={() => openTrial()}
      />

      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero theme={theme} />

        {/* Curated Live Creations */}
        <TemplateGallery onOpenTrial={() => openTrial()} />

        {/* Emotional Indian Couple Marriage Journey */}
        <MarriageJourneySection />

        {/* Full-Screen Scroll Experience Like an Actual Invite */}
        <LiveDemoSection theme={theme} onOpenTrial={() => openTrial()} />

        {/* Curated Mood Palettes */}
        <TraditionsSection activeTheme={activeTheme} onSelectTheme={setActiveTheme} />

        <FeaturesAndSteps
          onOpenTrial={() => openTrial()}
          onOpenBuy={() => setBuyOpen(true)}
        />

        <ComponentsShowcase theme={theme} />

        <TestimonialsAndFooter
          onOpenTrial={() => openTrial()}
          onOpenBuy={() => setBuyOpen(true)}
        />
      </main>

      <TrialModal
        key={`${trialDefaults.couple}-${trialDefaults.themeId}-${trialOpen}`}
        isOpen={trialOpen}
        onClose={() => setTrialOpen(false)}
        initialCouple={trialDefaults.couple}
        initialTheme={trialDefaults.themeId}
        onUpgradeToBuy={() => setBuyOpen(true)}
      />

      <BuyModal isOpen={buyOpen} onClose={() => setBuyOpen(false)} />
    </div>
  );
};

export default App;
