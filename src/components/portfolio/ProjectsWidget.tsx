import { Folder, Github, Star, Eye, SmilePlus } from 'lucide-react';
import { useState } from 'react';
import { ProjectModal } from './ProjectModal';
import { useSound } from '@/hooks/useSound';
import { PROJECTS_DATA, type Project } from '@/data/portfolio';

export type { Project };

const BONUS_EMOJIS = ['👏', '💎', '⚡', '❤️'];

interface ReactionItem {
  emoji: string;
  count: number;
  reacted: boolean;
}

const getInitialReactions = (seed: number): ReactionItem[] => [
  { emoji: '🚀', count: 24 + seed * 7, reacted: true },
  { emoji: '🔥', count: 15 + seed * 5, reacted: seed % 2 === 0 },
  { emoji: '👀', count: 9 + seed * 3, reacted: false },
  { emoji: '💯', count: 6 + seed * 2, reacted: false },
];

const ProjectReactions = ({ seed }: { seed: number }) => {
  const { playClick, playHover } = useSound();
  const [reactions, setReactions] = useState<ReactionItem[]>(() =>
    getInitialReactions(seed)
  );
  const [showPicker, setShowPicker] = useState(false);

  const toggleReaction = (index: number) => {
    playClick();
    setReactions((prev) =>
      prev.map((r, i) =>
        i === index
          ? { ...r, reacted: !r.reacted, count: r.reacted ? r.count - 1 : r.count + 1 }
          : r
      )
    );
  };

  const addBonusReaction = (emoji: string) => {
    playClick();
    setReactions((prev) => {
      const existingIdx = prev.findIndex((r) => r.emoji === emoji);
      if (existingIdx >= 0) {
        return prev.map((r, i) =>
          i === existingIdx
            ? { ...r, reacted: !r.reacted, count: r.reacted ? r.count - 1 : r.count + 1 }
            : r
        );
      }
      return [...prev, { emoji, count: 1, reacted: true }];
    });
    setShowPicker(false);
  };

  return (
    <div className="relative flex flex-wrap items-center gap-1.5 mt-3 mb-2">
      {reactions.map((react, index) => (
        <button
          key={react.emoji}
          type="button"
          onClick={() => toggleReaction(index)}
          onMouseEnter={playHover}
          aria-pressed={react.reacted}
          aria-label={`Reacción ${react.emoji}: ${react.count}`}
          className={`pressable inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[32px] rounded-lg text-xs font-semibold border focus:outline-none focus-visible:ring-2 focus-visible:ring-primary tabular-nums ${
            react.reacted
              ? 'bg-primary/15 border-primary/70 text-foreground'
              : 'bg-[var(--bg-secondary)] border-transparent text-muted-foreground hover:border-border hover:text-foreground'
          }`}
        >
          <span className="text-sm leading-none" aria-hidden="true">
            {react.emoji}
          </span>
          <span>{react.count}</span>
        </button>
      ))}

      <div className="relative">
        <button
          type="button"
          className="pressable flex items-center justify-center w-8 h-8 rounded-lg border border-transparent bg-[var(--bg-secondary)] text-muted-foreground hover:text-foreground hover:border-border focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          onMouseEnter={playHover}
          onClick={() => {
            playClick();
            setShowPicker((prev) => !prev);
          }}
          aria-label="Añadir reacción"
          aria-expanded={showPicker}
          title="Añadir reacción"
        >
          <SmilePlus className="w-4 h-4" aria-hidden="true" />
        </button>

        {showPicker && (
          <div
            className="absolute bottom-10 left-0 z-20 flex items-center gap-1 p-1.5 rounded-xl border shadow-xl animate-popover-in origin-bottom-left"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-palette)',
            }}
          >
            {BONUS_EMOJIS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => addBonusReaction(emoji)}
                className="pressable w-8 h-8 rounded-lg hover:bg-primary/15 flex items-center justify-center text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={`Reaccionar con ${emoji}`}
              >
                {emoji}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const ProjectsWidget = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { playClick } = useSound();

  const openProjectModal = (project: Project) => {
    playClick();
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <>
      <div className="widget scroll-widget">
        <div className="widget-header">
          <Folder className="w-4 h-4 text-primary" aria-hidden="true" />
          <span>Proyectos Destacados</span>
        </div>

        <div className="grid gap-4">
          {PROJECTS_DATA.map((project, index) => (
            <article key={project.id} className="project-card project-animate group">
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={`Vista previa de ${project.title}`}
                  width={600}
                  height={300}
                  loading="lazy"
                  decoding="async"
                  className="project-image transition-transform duration-300 ease-out-expo group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[var(--bg-main)] via-transparent to-transparent opacity-90"
                />
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-accent-yellow text-xs font-bold tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>{project.stars}</span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-base text-foreground mb-1.5 group-hover:text-primary transition-colors duration-150">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-2">
                  {project.tech.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 text-xs font-medium rounded-md bg-[var(--bg-secondary)] text-foreground/85 border border-border/50"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="px-2.5 py-0.5 text-xs font-medium rounded-md bg-[var(--bg-secondary)] text-muted-foreground">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>

                <ProjectReactions seed={index + 1} />

                <div className="flex flex-wrap gap-2 mt-4 pt-3.5 border-t border-border/50">
                  <button
                    type="button"
                    onClick={() => openProjectModal(project)}
                    className="pressable inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    Ver detalles
                  </button>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pressable inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-lg bg-[var(--bg-secondary)] text-foreground text-sm font-semibold border border-border/60 hover:border-border focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    Código
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </>
  );
};
