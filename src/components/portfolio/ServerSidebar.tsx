import {
  LayoutGrid,
  Activity,
  Gamepad2,
  Compass,
  Download,
  MessageSquare,
  Briefcase,
  GraduationCap,
  X,
  Menu,
  ChevronRight,
  Hash,
  type LucideIcon,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSound } from '@/hooks/useSound';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { lenisScrollTo } from '@/hooks/useLenis';
import { handleDownloadCV } from '@/lib/cv';

export type PortfolioTab = 'board' | 'activity' | 'hobbies';

interface ServerSidebarProps {
  activeTab: PortfolioTab;
  onTabChange: (tab: PortfolioTab, anchor?: string) => void;
}

interface NavItem {
  id: PortfolioTab;
  label: string;
  icon: LucideIcon;
  activeClass: string;
  hoverClass: string;
  anchor?: string;
}

// Static Tailwind class maps so JIT compiles every hover/active color reliably
const primaryGroup: NavItem[] = [
  {
    id: 'board',
    label: 'Inicio',
    icon: Compass,
    activeClass: 'bg-[#5865F2] text-white',
    hoverClass: 'group-hover:bg-[#5865F2] group-hover:text-white',
  },
  {
    id: 'board',
    label: 'Proyectos Destacados',
    icon: LayoutGrid,
    activeClass: 'bg-[#5865F2] text-white',
    hoverClass: 'group-hover:bg-[#5865F2] group-hover:text-white',
    anchor: '#proyectos',
  },
  {
    id: 'board',
    label: 'Experiencia',
    icon: Briefcase,
    activeClass: 'bg-[#f0b232] text-[#111214]',
    hoverClass: 'group-hover:bg-[#f0b232] group-hover:text-[#111214]',
    anchor: '#experiencia',
  },
  {
    id: 'board',
    label: 'Educación & Certificaciones',
    icon: GraduationCap,
    activeClass: 'bg-[#00c2a8] text-[#082420]',
    hoverClass: 'group-hover:bg-[#00c2a8] group-hover:text-[#082420]',
    anchor: '#educacion',
  },
  {
    id: 'board',
    label: 'Envíame un mensaje',
    icon: MessageSquare,
    activeClass: 'bg-primary text-primary-foreground',
    hoverClass: 'group-hover:bg-primary group-hover:text-primary-foreground',
    anchor: '#contacto',
  },
];

const secondaryGroup: NavItem[] = [
  {
    id: 'activity',
    label: 'Stack & Workflow',
    icon: Activity,
    activeClass: 'bg-[#eb459e] text-white',
    hoverClass: 'group-hover:bg-[#eb459e] group-hover:text-white',
  },
  {
    id: 'hobbies',
    label: 'Mis Hobbies',
    icon: Gamepad2,
    activeClass: 'bg-[#23a559] text-white',
    hoverClass: 'group-hover:bg-[#23a559] group-hover:text-white',
  },
];

const TAB_CHANNEL_NAME: Record<PortfolioTab, string> = {
  board: 'inicio-portafolio',
  activity: 'stack-y-workflow',
  hobbies: 'mis-hobbies',
};

export const ServerSidebar = ({ activeTab, onTabChange }: ServerSidebarProps) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { playClick, playHover } = useSound();

  // Lock body scroll & handle Escape key when mobile drawer is open
  useEffect(() => {
    if (!isMobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMobileOpen]);

  const handleNavClick = (item: NavItem) => {
    playClick();
    onTabChange(item.id, item.anchor);
    setIsMobileOpen(false);

    if (item.anchor) {
      window.setTimeout(() => {
        const element = document.querySelector(item.anchor!) as HTMLElement | null;
        if (element) {
          // Offset extra on mobile to account for sticky topbar
          const isMobile = window.innerWidth < 1024;
          lenisScrollTo(element, { duration: 1.0, offset: isMobile ? -76 : -28 });
        }
      }, 120);
    } else {
      lenisScrollTo(0, { duration: 0.9, offset: 0 });
    }
  };

  const onDownloadClick = () => {
    playClick();
    setIsMobileOpen(false);
    void handleDownloadCV();
  };

  const renderDesktopIcon = (server: NavItem, isHome = false) => {
    const Icon = server.icon;
    const isActive =
      (isHome && activeTab === 'board') ||
      (!isHome && activeTab === server.id && !server.anchor);

    return (
      <Tooltip key={server.label}>
        <TooltipTrigger asChild>
          <button
            type="button"
            aria-label={server.label}
            aria-current={isActive ? 'page' : undefined}
            className="relative group flex justify-center w-full py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
            onClick={() => handleNavClick(server)}
            onMouseEnter={() => {
              if (!isActive) playHover();
            }}
          >
            {/* Discord active/hover pill indicator */}
            <span
              aria-hidden="true"
              className={`absolute left-0 w-1 bg-[var(--fg-main)] rounded-r-full top-1/2 -translate-y-1/2 transition-[height,opacity] duration-200 ease-out-expo ${
                isActive
                  ? 'h-9 opacity-100'
                  : 'h-0 opacity-0 group-hover:h-5 group-hover:opacity-100'
              }`}
            />

            <span
              className={`pressable flex items-center justify-center w-12 h-12 overflow-hidden transition-[border-radius,background-color,color,transform] duration-200 ease-out-expo ${
                isActive
                  ? `rounded-2xl ${server.activeClass} shadow-md`
                  : `rounded-[24px] bg-[var(--bg-secondary)] text-[var(--fg-main)] group-hover:rounded-2xl ${server.hoverClass}`
              }`}
            >
              <Icon className="w-[21px] h-[21px]" aria-hidden="true" />
            </span>

            {isHome && !isActive && (
              <span
                aria-hidden="true"
                className="absolute bottom-0.5 right-2.5 w-3.5 h-3.5 rounded-full bg-[#f23f42] border-[3px] z-20"
                style={{ borderColor: 'var(--bg-tertiary)' }}
              />
            )}
          </button>
        </TooltipTrigger>
        <TooltipContent
          side="right"
          sideOffset={16}
          className="bg-[#111214] text-white border border-white/10 shadow-xl text-xs font-semibold leading-none py-2 px-3 z-[100]"
        >
          {server.label}
        </TooltipContent>
      </Tooltip>
    );
  };

  const renderMobileItem = (server: NavItem, isHome = false) => {
    const Icon = server.icon;
    const isActive =
      (isHome && activeTab === 'board') ||
      (!isHome && activeTab === server.id && !server.anchor);

    return (
      <button
        key={server.label}
        type="button"
        aria-current={isActive ? 'page' : undefined}
        className={`pressable flex items-center gap-3 w-full px-3 py-2.5 min-h-[44px] rounded-xl text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          isActive
            ? 'bg-primary/15 text-foreground'
            : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
        }`}
        onClick={() => handleNavClick(server)}
      >
        <span
          className={`flex items-center justify-center w-9 h-9 rounded-xl shrink-0 transition-colors duration-150 ${
            isActive ? server.activeClass : 'bg-[var(--bg-main)] text-[var(--fg-muted)]'
          }`}
        >
          <Icon className="w-4 h-4" aria-hidden="true" />
        </span>
        <span className="text-sm font-semibold flex-1 min-w-0 truncate">
          {server.label}
        </span>
        {server.anchor && (
          <ChevronRight className="w-4 h-4 shrink-0 opacity-40" aria-hidden="true" />
        )}
      </button>
    );
  };

  return (
    <>
      {/* ===================== MOBILE FIXED TOPBAR (follows scroll, zero banner overlap) ===================== */}
      <div className="lg:hidden h-14 shrink-0" aria-hidden="true" />
      <header
        className="lg:hidden fixed top-0 left-0 right-0 h-14 px-3 sm:px-4 z-40 flex items-center justify-between border-b backdrop-blur-md shadow-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg-tertiary) 92%, transparent)',
          borderColor: 'color-mix(in srgb, var(--border-palette) 60%, transparent)',
        }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            className="pressable inline-flex items-center justify-center w-10 h-10 rounded-xl border text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-palette)',
            }}
            onClick={() => {
              setIsMobileOpen(true);
              playClick();
            }}
            aria-label="Abrir menú de navegación"
            aria-expanded={isMobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1.5 min-w-0">
            <Hash className="w-4 h-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span className="text-sm font-bold text-foreground truncate">
              {TAB_CHANNEL_NAME[activeTab]}
            </span>
          </div>
        </div>

        {/* Quick tab switcher pills on mobile */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick(primaryGroup[0])}
            aria-label="Inicio"
            className={`pressable p-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'board'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-white/5'
            }`}
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(secondaryGroup[0])}
            aria-label="Stack y Workflow"
            className={`pressable p-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'activity'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-white/5'
            }`}
          >
            <Activity className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(secondaryGroup[1])}
            aria-label="Mis Hobbies"
            className={`pressable p-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'hobbies'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-white/5'
            }`}
          >
            <Gamepad2 className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* ===================== MOBILE BACKDROP ===================== */}
      <div
        aria-hidden="true"
        className={`lg:hidden fixed inset-0 z-[55] transition-opacity duration-200 ${
          isMobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        style={{ background: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(4px)' }}
        onClick={() => setIsMobileOpen(false)}
        data-lenis-prevent
      />

      {/* ===================== MOBILE SIDEBAR DRAWER ===================== */}
      <nav
        id="mobile-nav-drawer"
        aria-label="Menú principal"
        aria-hidden={!isMobileOpen}
        className={`lg:hidden fixed top-0 left-0 z-[56] h-full w-[280px] max-w-[85vw] flex flex-col transition-transform duration-300 ease-drawer border-r shadow-2xl ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          backgroundColor: 'var(--bg-tertiary)',
          borderColor: 'var(--border-palette)',
        }}
        data-lenis-prevent
      >
        <div
          className="flex items-center justify-between px-4 py-4 shrink-0 border-b"
          style={{ borderColor: 'color-mix(in srgb, var(--border-palette) 60%, transparent)' }}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center">
              <Compass className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-foreground">Navegación</h2>
              <p className="text-xs text-muted-foreground">Juan Diego · DevFolio</p>
            </div>
          </div>
          <button
            type="button"
            className="pressable p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Cerrar menú"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar py-3 px-3 space-y-1">
          <p className="px-2 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Principal
          </p>
          {renderMobileItem(primaryGroup[0], true)}
          {primaryGroup.slice(1).map((server) => renderMobileItem(server))}

          <div
            className="h-px mx-2 my-3"
            style={{ backgroundColor: 'var(--border-palette)' }}
          />

          <p className="px-2 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Secciones
          </p>
          {secondaryGroup.map((server) => renderMobileItem(server))}

          <div
            className="h-px mx-2 my-3"
            style={{ backgroundColor: 'var(--border-palette)' }}
          />

          <button
            type="button"
            className="pressable flex items-center gap-3 w-full px-3 py-2.5 min-h-[44px] rounded-xl text-left hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            onClick={onDownloadClick}
          >
            <span
              className="flex items-center justify-center w-9 h-9 rounded-xl shrink-0 border border-dashed"
              style={{
                borderColor: 'hsl(var(--accent-green))',
                color: 'hsl(var(--accent-green))',
              }}
            >
              <Download className="w-4 h-4" aria-hidden="true" />
            </span>
            <span
              className="text-sm font-semibold"
              style={{ color: 'hsl(var(--accent-green))' }}
            >
              Descargar CV
            </span>
          </button>
        </div>

        <div
          className="shrink-0 px-4 py-3 border-t"
          style={{ borderColor: 'color-mix(in srgb, var(--border-palette) 60%, transparent)' }}
        >
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: 'hsl(var(--accent-green))' }}
            />
            <span className="text-xs font-medium text-muted-foreground">
              Online · Disponible para proyectos
            </span>
          </div>
        </div>
      </nav>

      {/* ===================== DESKTOP DISCORD SERVER RAIL ===================== */}
      <nav
        aria-label="Navegación principal"
        className="hidden lg:flex sticky top-8 h-auto max-h-[calc(100vh-4rem)] rounded-[24px] flex-col items-center py-3 gap-1.5 shadow-xl z-40 border w-[72px]"
        style={{
          backgroundColor: 'var(--bg-tertiary)',
          borderColor: 'color-mix(in srgb, var(--border-palette) 55%, transparent)',
        }}
      >
        {renderDesktopIcon(primaryGroup[0], true)}

        <div
          className="w-8 h-0.5 rounded-full mx-auto my-1"
          style={{ backgroundColor: 'var(--border-palette)' }}
        />

        <div className="flex-1 w-full overflow-y-auto overflow-x-hidden custom-scrollbar-widget flex flex-col items-center gap-1.5 py-0.5">
          {primaryGroup.slice(1).map((server) => renderDesktopIcon(server))}

          <div
            className="w-8 h-0.5 rounded-full mx-auto my-1.5"
            style={{ backgroundColor: 'var(--border-palette)' }}
          />

          {secondaryGroup.map((server) => renderDesktopIcon(server))}

          {/* Download CV action */}
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                aria-label="Descargar CV"
                className="relative group flex justify-center w-full mt-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
                onMouseEnter={playHover}
                onClick={onDownloadClick}
              >
                <span className="pressable flex items-center justify-center w-12 h-12 transition-[border-radius,background-color,color,border-color,transform] duration-200 ease-out-expo overflow-hidden border border-dashed group-hover:border-solid border-[var(--border-palette)] rounded-[24px] group-hover:rounded-2xl bg-transparent group-hover:bg-[#23a559] text-[#23a559] group-hover:text-white group-hover:border-transparent">
                  <Download className="w-[21px] h-[21px]" aria-hidden="true" />
                </span>
              </button>
            </TooltipTrigger>
            <TooltipContent
              side="right"
              sideOffset={16}
              className="bg-[#111214] text-white border border-white/10 shadow-xl text-xs font-semibold leading-none py-2 px-3 z-[100]"
            >
              Descargar CV
            </TooltipContent>
          </Tooltip>
        </div>
      </nav>
    </>
  );
};
