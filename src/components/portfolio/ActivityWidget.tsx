import { useState } from 'react';
import { Workflow, Clock, Star, TrendingUp, Layers } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { BrandIcons } from './BrandIcons';
import { useSound } from '@/hooks/useSound';

const workflow = [
  {
    category: 'Fundamentos',
    accentColor: '#a78bfa',
    description: 'Lenguajes, runtimes y herramientas base que uso en cada proyecto',
    items: [
      { name: 'TypeScript', icon: BrandIcons.TypeScript, desc: 'Tipado estático', color: '#3178C6', badge: 'Principal', rating: 5 },
      { name: 'Git', icon: BrandIcons.Git, desc: 'Control de versiones', color: '#F05032', badge: 'Diario', rating: 5 },
      { name: 'GitHub', icon: BrandIcons.GitHub, desc: 'Hosting de código', color: '#ffffff', badge: 'Diario', rating: 5 },
      { name: 'Node.js', icon: BrandIcons.NodeJS, desc: 'Runtime JS', color: '#5FA04E', badge: 'Diario', rating: 5 },
      { name: 'Vite', icon: BrandIcons.Vite, desc: 'Build Tool', color: '#646CFF', badge: 'Build', rating: 5 },
      { name: 'Biome', icon: BrandIcons.Biome, desc: 'Linter & Formatter', color: '#60A5FA', badge: 'Linter', rating: 5 },
      { name: 'Bun', icon: BrandIcons.Bun, desc: 'Runtime Alterno', color: '#F9F1E1', badge: 'Runtime', rating: 4 },
      { name: 'pnpm', icon: BrandIcons.Pnpm, desc: 'Package Manager', color: '#F69220', badge: 'PM', rating: 4 },
    ],
  },
  {
    category: 'Entorno',
    accentColor: '#60a5fa',
    description: 'Mi setup de desarrollo: IDEs, terminales, servidores locales y sistemas operativos',
    items: [
      { name: 'Cursor', icon: BrandIcons.Cursor, desc: 'IDE IA Principal', color: '#ffffff', badge: 'Principal', rating: 5 },
      { name: 'Antigravity', icon: BrandIcons.Antigravity, desc: 'Editor IA de Google', color: '#3B82F6', badge: 'Diario', rating: 5 },
      { name: 'Warp', icon: BrandIcons.Warp, desc: 'Terminal IA', color: '#2DD4BF', badge: 'Diario', rating: 5 },
      { name: 'Windows', icon: BrandIcons.Windows, desc: 'OS Principal', color: '#00A4EF', badge: 'Principal', rating: 5 },
      { name: 'Linux', icon: BrandIcons.Linux, desc: 'OS Servidor', color: '#FCC624', badge: 'OS', rating: 2 },
      { name: 'XAMPP', icon: BrandIcons.XAMPP, desc: 'Servidor Local', color: '#FB7A24', badge: 'Local Dev', rating: 3 },
    ],
  },
  {
    category: 'IA',
    accentColor: '#f472b6',
    description: 'Modelos, asistentes y herramientas de Inteligencia Artificial que potencian mi flujo',
    items: [
      { name: 'Claude', icon: BrandIcons.Claude, desc: 'Consultas Complejas', color: '#D97757', badge: 'Principal', rating: 5 },
      { name: 'Gemini', icon: BrandIcons.Gemini, desc: 'Asistente Google', color: '#4E88D4', badge: 'Avanzado', rating: 5 },
      { name: 'Codex', icon: BrandIcons.Codex, desc: 'Generación de código', color: '#10A37F', badge: 'IA Code', rating: 4 },
      { name: 'Jules', icon: BrandIcons.GoogleJules, desc: 'Agente IA de Google', color: '#715CD7', badge: 'Agente', rating: 4 },
      { name: 'Lovable', icon: BrandIcons.Lovable, desc: 'AI App Builder', color: '#E61363', badge: 'Builder', rating: 4 },
    ],
  },
  {
    category: 'Frontend',
    accentColor: '#4ade80',
    description: 'Frameworks, librerías de componentes y herramientas de UI',
    items: [
      { name: 'Next.js', icon: BrandIcons.NextJS, desc: 'React Framework SSR', color: '#ffffff', badge: 'Principal', rating: 5 },
      { name: 'Shadcn/ui', icon: BrandIcons.Shadcn, desc: 'Component Library', color: '#a78bfa', badge: 'Componentes', rating: 5 },
      { name: 'Tailwind', icon: BrandIcons.Tailwind, desc: 'Utility-first CSS', color: '#06B6D4', badge: 'Diario', rating: 5 },
      { name: 'TanStack', icon: BrandIcons.TanStack, desc: 'Gestión de estado y rutas', color: '#FF4154', badge: 'Async/Router', rating: 5 },
      { name: 'Astro', icon: BrandIcons.Astro, desc: 'Content Framework', color: '#FF5D01', badge: 'MPA', rating: 4 },
      { name: 'React Bits', icon: BrandIcons.React, desc: 'Animaciones React', color: '#61DAFB', badge: 'Animaciones', rating: 4 },
    ],
  },
  {
    category: 'Backend & DevOps',
    accentColor: '#fbbf24',
    description: 'BaaS, bases de datos reactivas, APIs, autenticación y despliegue en la nube',
    items: [
      { name: 'InsForge', icon: BrandIcons.InsForge, desc: 'Backend as a Service', color: '#F97316', badge: 'Principal', rating: 5 },
      { name: 'Appwrite', icon: BrandIcons.Appwrite, desc: 'Backend as a Service', color: '#F02E65', badge: 'BaaS', rating: 2 },
      { name: 'Convex', icon: BrandIcons.Convex, desc: 'Base de datos reactiva', color: '#F3B01C', badge: 'BaaS', rating: 3 },
      { name: 'Supabase', icon: BrandIcons.Supabase, desc: 'Postgres Backend', color: '#3ECF8E', badge: 'BaaS', rating: 3 },
      { name: 'Clerk', icon: BrandIcons.Clerk, desc: 'Autenticación', color: '#6C47FF', badge: 'Auth', rating: 4 },
      { name: 'Postman', icon: BrandIcons.Postman, desc: 'API Testing', color: '#FF6C37', badge: 'API', rating: 4 },
      { name: 'PostgreSQL', icon: BrandIcons.PostgreSQL, desc: 'Base de Datos', color: '#4169E1', badge: 'DB', rating: 5 },
      { name: 'MariaDB', icon: BrandIcons.MariaDB, desc: 'Base de Datos', color: '#00A2C1', badge: 'DB', rating: 5 },
      { name: 'PHP', icon: BrandIcons.PHP, desc: 'Backend Scripting', color: '#777BB4', badge: 'Backend', rating: 5 },
      { name: 'Vercel', icon: BrandIcons.Vercel, desc: 'Edge Deployment', color: '#ffffff', badge: 'Deploy', rating: 5 },
      { name: 'Hostinger', icon: BrandIcons.Hostinger, desc: 'Web Hosting', color: '#673AB7', badge: 'Host', rating: 5 },
    ],
  },
  {
    category: 'Productividad & Diseño',
    accentColor: '#22d3ee',
    description: 'Diseño de interfaces, bases de conocimiento y organización de proyectos',
    items: [
      { name: 'Figma', icon: BrandIcons.Figma, desc: 'Diseño UI/UX', color: '#F24E1E', badge: 'Principal', rating: 5 },
      { name: 'Obsidian', icon: BrandIcons.Obsidian, desc: 'Knowledge Base', color: '#7C3AED', badge: 'Notas', rating: 5 },
      { name: 'Notion', icon: BrandIcons.Notion, desc: 'Docs & Proyectos', color: '#ffffff', badge: 'Diario', rating: 4 },
      { name: 'Excalidraw', icon: BrandIcons.Excalidraw, desc: 'Diagramas Rápidos', color: '#6965DB', badge: 'Sketch', rating: 4 },
      { name: 'Miro', icon: BrandIcons.Miro, desc: 'Whiteboard Collab', color: '#FFD02F', badge: 'Collab', rating: 3 },
    ],
  },
  {
    category: 'Testing',
    accentColor: '#69D3A7',
    description: 'Frameworks y agentes de testing para calidad de código',
    items: [
      { name: 'TestSprite', icon: BrandIcons.TestSprite, desc: 'Testing IA Autónomo', color: '#22D3EE', badge: 'Principal', rating: 5 },
      { name: 'Cypress', icon: BrandIcons.Cypress, desc: 'E2E Testing', color: '#69D3A7', badge: 'Testing', rating: 3 },
    ],
  },
];

const MiniRating = ({ rating, color }: { rating: number; color: string }) => (
  <div className="flex gap-0.5" aria-label={`Nivel ${rating} de 5`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        className="w-2.5 h-2.5"
        fill={i <= rating ? color : 'transparent'}
        stroke={i <= rating ? color : 'var(--fg-muted)'}
        strokeWidth={i <= rating ? 0 : 1.5}
        aria-hidden="true"
      />
    ))}
  </div>
);

export const ActivityWidget = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const { playClick } = useSound();

  const totalTools = workflow.reduce((a, s) => a + s.items.length, 0);
  const visibleSections =
    selectedCategory === 'Todas'
      ? workflow
      : workflow.filter((s) => s.category === selectedCategory);

  return (
    <div className="space-y-4">
      {/* Header + Quick Category Filter Pills */}
      <div className="widget widget-animate space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="p-2.5 rounded-xl shadow-md"
              style={{
                background:
                  'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
              }}
            >
              <Workflow className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-foreground leading-tight">
                Mi Workflow
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Herramientas y servicios que uso a diario
              </p>
            </div>
          </div>

          <div
            className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tabular-nums"
            style={{
              backgroundColor: 'var(--bg-main)',
              color: 'hsl(var(--accent-green))',
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: 'hsl(var(--accent-green))' }}
              aria-hidden="true"
            />
            {totalTools} activas
          </div>
        </div>

        {/* Category filter bar for fast scanning */}
        <div
          className="flex flex-wrap gap-1.5 pt-2 border-t border-border/50"
          role="tablist"
          aria-label="Filtrar herramientas por categoría"
        >
          {['Todas', ...workflow.map((s) => s.category)].map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  playClick();
                  setSelectedCategory(cat);
                }}
                className={`pressable px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isSelected
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-[var(--bg-main)] text-muted-foreground border-border/50 hover:text-foreground hover:border-border'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Cards */}
      {visibleSections.map((section) => (
        <div key={section.category} className="widget animate-fade-in">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: section.accentColor }}
                  aria-hidden="true"
                />
                <h3
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: section.accentColor }}
                >
                  {section.category}
                </h3>
                <span
                  className="text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums"
                  style={{
                    backgroundColor: `${section.accentColor}1f`,
                    color: section.accentColor,
                  }}
                >
                  {section.items.length}
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {section.description}
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0 text-xs tabular-nums">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Layers className="w-3.5 h-3.5" style={{ color: section.accentColor }} aria-hidden="true" />
                <span className="font-semibold text-foreground">{section.items.length}</span>
                <span>tools</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <TrendingUp className="w-3.5 h-3.5 text-accent-yellow" aria-hidden="true" />
                <span className="font-semibold text-foreground">
                  {section.items.filter((i) => i.badge === 'Principal').length}
                </span>
                <span>core</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {section.items.map((item) => {
              const isPrincipal = item.badge === 'Principal';
              return (
                <Tooltip key={item.name}>
                  <TooltipTrigger asChild>
                    <div
                      tabIndex={0}
                      className="hover-lift group relative flex items-start gap-3 p-3.5 rounded-xl border border-border/50 hover:border-border text-left overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      style={{ backgroundColor: 'var(--bg-main)' }}
                    >
                      {/* App Icon */}
                      <div
                        className="relative flex items-center justify-center w-11 h-11 rounded-xl shrink-0"
                        style={{
                          backgroundColor: `${item.color}1a`,
                          color: item.color,
                          boxShadow: `0 0 0 1px ${item.color}22 inset`,
                        }}
                      >
                        <item.icon className="w-6 h-6 relative z-10" />

                        {isPrincipal && (
                          <span
                            className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center"
                            style={{
                              backgroundColor: 'hsl(var(--accent-yellow))',
                              boxShadow: '0 0 0 2px var(--bg-main)',
                            }}
                            title="Herramienta principal"
                          >
                            <Star className="w-2.5 h-2.5 text-[#111214]" fill="currentColor" aria-hidden="true" />
                          </span>
                        )}
                      </div>

                      {/* Text content */}
                      <div className="flex-1 min-w-0 space-y-1.5">
                        <div>
                          <span className="text-sm font-semibold leading-tight block text-foreground truncate">
                            {item.name}
                          </span>
                          <span className="text-xs block mt-0.5 leading-snug text-muted-foreground truncate">
                            {item.desc}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 flex-wrap">
                          <MiniRating rating={item.rating} color={item.color} />
                          <span
                            className="text-[11px] font-semibold px-1.5 py-0.5 rounded-md leading-none"
                            style={{
                              backgroundColor: `${section.accentColor}1a`,
                              color: section.accentColor,
                            }}
                          >
                            {item.badge}
                          </span>
                        </div>
                      </div>
                    </div>
                  </TooltipTrigger>

                  <TooltipContent
                    side="top"
                    sideOffset={6}
                    className="bg-[#111214] text-white border border-white/10 shadow-2xl px-3 py-2 max-w-[240px]"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-sm leading-none">{item.name}</span>
                      <span
                        className="text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide leading-none"
                        style={{
                          backgroundColor: `${section.accentColor}26`,
                          color: section.accentColor,
                        }}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-xs text-white/75 leading-snug">{item.desc}</p>
                    <div className="flex items-center gap-2 mt-1.5 pt-1.5 border-t border-white/10">
                      <MiniRating rating={item.rating} color={item.color} />
                      <span className="text-[11px] text-white/60">
                        {item.rating === 5
                          ? 'Uso intensivo'
                          : item.rating === 4
                            ? 'Uso frecuente'
                            : 'Uso ocasional'}
                      </span>
                    </div>
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </div>
        </div>
      ))}

      {/* Footer Status */}
      <div className="widget">
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs gap-2 text-center sm:text-left text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Pipeline activa · Stack actualizado</span>
          </div>
          <div
            className="flex items-center gap-1.5 font-bold shrink-0"
            style={{ color: 'hsl(var(--accent-green))' }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: 'hsl(var(--accent-green))' }}
              aria-hidden="true"
            />
            Todo operativo
          </div>
        </div>
      </div>
    </div>
  );
};
