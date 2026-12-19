import {
  Github,
  ExternalLink,
  Star,
  Code2,
  Zap,
  Info,
  CheckCircle2,
  Users,
  Calendar,
  Sparkles,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import type { Project } from '@/data/portfolio';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const DOT_COLORS = [
  'hsl(var(--primary))',
  'hsl(var(--accent-green))',
  'hsl(var(--accent-pink))',
  'hsl(var(--accent-yellow))',
  'hsl(var(--accent-cyan))',
  'hsl(var(--accent-purple))',
];

export const ProjectModal = ({ project, isOpen, onClose }: ProjectModalProps) => {
  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      {/* Keep Radix Dialog native centered transforms — no conflicting slide-up-fade */}
      <DialogContent
        className="max-w-[540px] w-[94vw] p-0 gap-0 overflow-hidden shadow-2xl border border-border/80 rounded-2xl"
        style={{
          maxHeight: '90vh',
          backgroundColor: 'var(--bg-tertiary)',
        }}
      >
        <DialogTitle className="sr-only">Detalles del proyecto: {project.title}</DialogTitle>
        <DialogDescription className="sr-only">
          Vista detallada de {project.title}
        </DialogDescription>

        <div
          className="w-full relative rounded-2xl overflow-hidden flex flex-col max-h-[90vh]"
          style={{ backgroundColor: 'var(--bg-tertiary)' }}
        >
          {/* Banner with valid CSS color-mix gradient */}
          <div className="h-[140px] sm:h-[160px] w-full relative overflow-hidden shrink-0">
            <img
              src={project.image}
              alt={project.title}
              width={600}
              height={300}
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, var(--bg-tertiary) 0%, color-mix(in srgb, var(--bg-tertiary) 45%, transparent) 55%, transparent 100%)',
              }}
            />
            <div
              className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-xs font-bold border border-white/10 tabular-nums"
              style={{ color: 'hsl(var(--accent-yellow))' }}
            >
              <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>{project.stars}</span>
            </div>
          </div>

          {/* Thumbnail + Badges */}
          <div className="px-4 sm:px-5 relative z-10 -mt-11 flex justify-between items-end shrink-0">
            <div className="relative">
              <div
                className="p-1 rounded-2xl inline-block"
                style={{ backgroundColor: 'var(--bg-tertiary)' }}
              >
                <div
                  className="w-20 h-20 rounded-xl overflow-hidden shadow-lg"
                  style={{ backgroundColor: 'var(--bg-main)' }}
                >
                  <img
                    src={project.image}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <span
                aria-hidden="true"
                className="absolute bottom-1 right-1 w-5 h-5 rounded-full z-10"
                style={{
                  backgroundColor: 'hsl(var(--accent-green))',
                  boxShadow: '0 0 0 4px var(--bg-tertiary)',
                }}
              />
            </div>

            <div className="pb-2">
              <div
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-border/60"
                style={{ backgroundColor: 'var(--bg-main)' }}
                aria-hidden="true"
              >
                <Star className="w-3.5 h-3.5 fill-current text-accent-yellow" />
                <Code2 className="w-3.5 h-3.5 text-primary" />
                <Zap className="w-3.5 h-3.5 text-accent-pink" />
              </div>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="px-4 sm:px-5 pb-5 mt-3 flex-1 overflow-y-auto custom-scrollbar">
            <div className="mb-3">
              <h2 className="text-xl sm:text-2xl font-extrabold leading-tight tracking-tight text-foreground">
                {project.title}
              </h2>
              <p className="text-sm font-medium mt-0.5 text-muted-foreground">
                {project.role}
              </p>
            </div>

            <div className="h-px bg-border/60 my-3" />

            {/* Meta: Duración + Equipo */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
              <div
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-border/50"
                style={{ backgroundColor: 'var(--bg-main)' }}
              >
                <Calendar className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-[11px] font-bold uppercase text-muted-foreground">
                    Duración
                  </div>
                  <div className="text-sm font-semibold text-foreground">
                    {project.duration}
                  </div>
                </div>
              </div>
              <div
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-border/50"
                style={{ backgroundColor: 'var(--bg-main)' }}
              >
                <Users className="w-4 h-4 text-accent-pink shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-[11px] font-bold uppercase text-muted-foreground">
                    Equipo
                  </div>
                  <div className="text-sm font-semibold text-foreground">
                    {project.team}
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-4">
              <h3 className="text-[11px] font-bold uppercase tracking-wider mb-1.5 text-muted-foreground">
                Acerca de este proyecto
              </h3>
              <p className="text-sm leading-relaxed text-foreground/90">
                {project.longDescription}
              </p>
            </div>

            <div className="h-px bg-border/60 my-3" />

            {/* Features */}
            <div className="mb-4">
              <h3 className="text-[11px] font-bold uppercase tracking-wider mb-2.5 flex items-center gap-1.5 text-muted-foreground">
                <Sparkles className="w-3.5 h-3.5 text-accent-yellow" aria-hidden="true" />
                Características
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-2 px-3 py-2 rounded-lg border border-border/40 bg-[var(--bg-main)]/80 hover:bg-[var(--bg-main)] transition-colors duration-150"
                  >
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5 text-accent-green"
                      aria-hidden="true"
                    />
                    <span className="text-xs sm:text-[13px] leading-snug text-foreground/90">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-px bg-border/60 my-3" />

            {/* Stack */}
            <div className="mb-4">
              <h3 className="text-[11px] font-bold uppercase tracking-wider mb-2 text-muted-foreground">
                Stack Tecnológico
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((tech, i) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border border-border/60 bg-[var(--bg-main)] text-foreground"
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: DOT_COLORS[i % DOT_COLORS.length] }}
                    />
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="h-px bg-border/60 my-3" />

            {/* Actions — WCAG AA compliant foreground on primary */}
            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable flex-1 py-2.5 px-4 rounded-xl bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center gap-2 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                Visitar Web
              </a>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable flex-1 py-2.5 px-4 rounded-xl border border-border bg-[var(--bg-main)] text-foreground hover:bg-[var(--bg-secondary)] text-sm font-bold flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                Ver Código
              </a>
            </div>

            <div
              className="mt-4 p-3 rounded-xl text-xs flex items-center gap-2.5 border border-border/50 text-muted-foreground"
              style={{ backgroundColor: 'var(--bg-main)' }}
            >
              <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Proyecto desarrollado como parte de mi portafolio profesional.</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
