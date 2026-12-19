import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { useLenis, lenisScrollTo } from '@/hooks/useLenis';
import { useGSAPAnimations } from '@/hooks/useGSAPAnimations';
import { useFollowSticky } from '@/hooks/useFollowSticky';
import { ProfileCard } from '@/components/portfolio/ProfileCard';
import { StatsWidget } from '@/components/portfolio/StatsWidget';
import { ProjectsWidget } from '@/components/portfolio/ProjectsWidget';
import { ExperienceWidget } from '@/components/portfolio/ExperienceWidget';
import { EducationWidget } from '@/components/portfolio/EducationWidget';
import { ContactWidget } from '@/components/portfolio/ContactWidget';
import { ServerSidebar, type PortfolioTab } from '@/components/portfolio/ServerSidebar';
import { ColorPalettePicker } from '@/components/portfolio/ColorPalettePicker';
import { PortfolioFooter } from '@/components/portfolio/PortfolioFooter';

// Lazy-load heavy secondary tabs (cuts BrandIcons.tsx 58KB + Hobbies out of initial bundle)
const ActivityWidget = lazy(() =>
  import('@/components/portfolio/ActivityWidget').then((m) => ({
    default: m.ActivityWidget,
  }))
);

const HobbiesWidget = lazy(() =>
  import('@/components/portfolio/HobbiesWidget').then((m) => ({
    default: m.HobbiesWidget,
  }))
);

const TAB_TO_HASH: Record<PortfolioTab, string> = {
  board: '#inicio',
  activity: '#workflow',
  hobbies: '#hobbies',
};

const getTabFromHash = (): PortfolioTab => {
  if (typeof window === 'undefined') return 'board';
  const hash = window.location.hash.toLowerCase();
  if (hash === '#workflow' || hash === '#activity') return 'activity';
  if (hash === '#hobbies' || hash === '#mis-hobbies') return 'hobbies';
  return 'board';
};

const TabLoadingSkeleton = () => (
  <div className="widget space-y-4 animate-pulse" aria-busy="true" aria-label="Cargando sección">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-background/60" />
      <div className="space-y-2 flex-1">
        <div className="h-4 w-40 rounded bg-background/60" />
        <div className="h-3 w-64 rounded bg-background/40" />
      </div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="h-20 rounded-xl bg-background/50" />
      ))}
    </div>
  </div>
);

const Index = () => {
  const [activeTab, setActiveTab] = useState<PortfolioTab>(getTabFromHash);
  useLenis();
  useGSAPAnimations(activeTab);
  const profileColRef = useFollowSticky<HTMLDivElement>({ margin: 32 });

  // Sync browser back/forward navigation with activeTab
  useEffect(() => {
    const onHashChange = () => {
      const next = getTabFromHash();
      setActiveTab(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleTabChange = useCallback((tab: PortfolioTab, anchor?: string) => {
    setActiveTab(tab);
    const nextHash = anchor ?? TAB_TO_HASH[tab];
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, []);

  const handleGoHome = useCallback(() => {
    handleTabChange('board');
    lenisScrollTo(0, { duration: 0.9, offset: 0 });
  }, [handleTabChange]);

  return (
    <div className="min-h-screen bg-background relative overflow-x-clip">
      {/* Subtle palette-aware ambient top glow (replaces fixed magenta glow) */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[780px] max-w-full h-[520px] pointer-events-none opacity-35"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, hsl(var(--primary) / 0.22) 0%, transparent 68%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 pb-8 pt-0 lg:py-8 flex flex-col lg:flex-row relative z-10">
        {/* Server Sidebar — Mobile sticky topbar + drawer (< lg) | Desktop sticky server rail (>= lg) */}
        <div className="shrink-0 lg:mr-5 z-40">
          <ServerSidebar activeTab={activeTab} onTabChange={handleTabChange} />
        </div>

        <div className="flex-1 flex flex-col w-full min-w-0 pt-3 lg:pt-0">
          {/* Two-column layout (Profile + Active Content) */}
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-7">
            {/* Left Column — Profile Card (follow-sticky on desktop) */}
            <aside
              ref={profileColRef}
              aria-label="Perfil de Juan Diego"
              className="w-full lg:w-[340px] shrink-0 lg:sticky lg:self-start z-10"
            >
              <ProfileCard onGoHome={handleGoHome} />
            </aside>

            {/* Right Column — Main Content */}
            <main className="flex-1 min-w-0">
              {activeTab === 'board' && (
                <div className="space-y-4">
                  <StatsWidget />
                  <section id="proyectos" aria-label="Proyectos destacados">
                    <ProjectsWidget />
                  </section>
                  <section id="experiencia" aria-label="Experiencia laboral">
                    <ExperienceWidget />
                  </section>
                  <section id="educacion" aria-label="Educación y certificaciones">
                    <EducationWidget />
                  </section>
                  <section id="contacto" aria-label="Canal de contacto">
                    <ContactWidget />
                  </section>
                </div>
              )}

              {activeTab === 'activity' && (
                <Suspense fallback={<TabLoadingSkeleton />}>
                  <ActivityWidget />
                </Suspense>
              )}

              {activeTab === 'hobbies' && (
                <Suspense fallback={<TabLoadingSkeleton />}>
                  <HobbiesWidget />
                </Suspense>
              )}
            </main>
          </div>

          <PortfolioFooter />
        </div>
      </div>

      {/* Floating Color Palette Picker */}
      <ColorPalettePicker />
    </div>
  );
};

export default Index;
