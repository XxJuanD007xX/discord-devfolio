import {
  Code,
  GitBranch,
  Star,
  BarChart3,
  TrendingUp,
  Trophy,
  Flame,
  Award,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE_INFO } from '@/data/portfolio';

interface StatConfig {
  icon: LucideIcon;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
  accent: 'cyan' | 'green' | 'yellow';
  progress: number;
  rank: number;
  trend: string;
}

const stats: StatConfig[] = [
  {
    icon: Code,
    value: 50,
    suffix: '+',
    label: 'Proyectos',
    sublabel: 'Desarrollados',
    accent: 'cyan',
    progress: 85,
    rank: 1,
    trend: '+12/año',
  },
  {
    icon: GitBranch,
    value: 1200,
    suffix: '+',
    label: 'Commits',
    sublabel: 'GitHub Total',
    accent: 'green',
    progress: 92,
    rank: 2,
    trend: '+34/año',
  },
  {
    icon: Star,
    value: 15,
    suffix: '+',
    label: 'Clientes',
    sublabel: 'Satisfechos',
    accent: 'yellow',
    progress: 75,
    rank: 3,
    trend: '+5/año',
  },
];

const formatValue = (value: number, suffix: string): string => {
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K${suffix}`;
  return `${value}${suffix}`;
};

/** Animación de conteo con limpieza segura de requestAnimationFrame y soporte reduced-motion */
const useCountUp = (target: number, duration = 1200, delay = 150) => {
  const [count, setCount] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return target;
    }
    return 0;
  });

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setCount(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now() + delay;

    const frame = (now: number) => {
      if (now < startTime) {
        rafId = window.requestAnimationFrame(frame);
        return;
      }
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        setCount(target);
      }
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, duration, delay]);

  return count;
};

const StatCard = ({ stat, index }: { stat: StatConfig; index: number }) => {
  const count = useCountUp(stat.value, 1200, 150 + index * 100);
  const accentVar = `var(--accent-${stat.accent})`;

  return (
    <div
      className="hover-lift relative p-4 rounded-xl border border-border/50 hover:border-primary/40 overflow-hidden group"
      style={{ backgroundColor: 'var(--bg-main)' }}
    >
      {/* Header: Icon + Rank badge */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div
            className="p-2 rounded-lg"
            style={{
              backgroundColor: `hsl(${accentVar} / 0.14)`,
              color: `hsl(${accentVar})`,
            }}
          >
            <stat.icon className="w-4 h-4" aria-hidden="true" />
          </div>
          <span
            className="text-[11px] font-mono font-bold px-1.5 py-0.5 rounded-md tabular-nums"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              color: `hsl(${accentVar})`,
            }}
            title={`Ranking #${stat.rank}`}
          >
            #{stat.rank}
          </span>
        </div>

        <div
          className="flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums"
          style={{
            color: 'hsl(var(--accent-green))',
            backgroundColor: 'hsl(var(--accent-green) / 0.12)',
          }}
        >
          <TrendingUp className="w-3 h-3" aria-hidden="true" />
          <span>{stat.trend}</span>
        </div>
      </div>

      {/* Value */}
      <div className="text-2xl sm:text-3xl font-extrabold mb-0.5 tracking-tight tabular-nums text-foreground">
        {formatValue(count, stat.suffix)}
      </div>

      {/* Label */}
      <div className="text-xs font-bold uppercase tracking-wider text-foreground/85">
        {stat.label}
      </div>
      <div className="text-xs mt-0.5 text-muted-foreground">{stat.sublabel}</div>

      {/* Progress bar — valid HSL alpha syntax */}
      <div className="mt-3">
        <div
          className="h-1.5 rounded-full overflow-hidden"
          style={{ backgroundColor: 'var(--bg-secondary)' }}
          role="progressbar"
          aria-label={`${stat.label}: ${stat.progress}%`}
          aria-valuenow={stat.progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full transition-[width] duration-700 ease-out-expo"
            style={{
              width: `${stat.progress}%`,
              background: `linear-gradient(90deg, hsl(${accentVar} / 0.55), hsl(${accentVar}))`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const StatsWidget = () => {
  const { totalXP, maxXP, level } = PROFILE_INFO;
  const xpProgress = (totalXP / maxXP) * 100;
  const xpCount = useCountUp(totalXP, 1400, 250);

  return (
    <div className="widget widget-animate">
      <div className="widget-header justify-between mb-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-primary" aria-hidden="true" />
          <span>Leaderboard / Stats</span>
        </div>
        <div
          className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold"
          style={{
            backgroundColor: 'var(--bg-main)',
            color: 'hsl(var(--accent-green))',
          }}
        >
          <TrendingUp className="w-3 h-3" aria-hidden="true" />
          ACTIVE
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {stats.map((stat, index) => (
          <StatCard key={stat.label} stat={stat} index={index} />
        ))}
      </div>

      {/* XP Bar */}
      <div
        className="mt-4 p-3.5 rounded-xl border border-border/50"
        style={{ backgroundColor: 'var(--bg-main)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-accent-yellow" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider text-foreground">
              Experiencia Total
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-accent-orange" aria-hidden="true" />
            <span className="text-xs font-bold tabular-nums text-foreground">
              {xpCount.toLocaleString()} / {maxXP.toLocaleString()} XP
            </span>
          </div>
        </div>

        <div
          className="h-2.5 rounded-full overflow-hidden"
          style={{ backgroundColor: 'var(--bg-secondary)' }}
          role="progressbar"
          aria-label="Experiencia total"
          aria-valuenow={totalXP}
          aria-valuemin={0}
          aria-valuemax={maxXP}
        >
          <div
            className="h-full rounded-full transition-[width] duration-700 ease-out-expo"
            style={{
              width: `${xpProgress}%`,
              background:
                'linear-gradient(90deg, var(--gradient-start), var(--gradient-end))',
            }}
          />
        </div>

        <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground tabular-nums">
          <span className="flex items-center gap-1 font-medium">
            <Award className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            Nivel {level}
          </span>
          <span>
            {(maxXP - totalXP).toLocaleString()} XP para Nivel {level + 1}
          </span>
        </div>
      </div>
    </div>
  );
};
