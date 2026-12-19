import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Twitter,
  Sparkles,
  Sword,
  Shield,
  Home,
  Download,
  Circle,
  Moon,
  MinusCircle,
  Terminal,
} from 'lucide-react';
import { useState, useEffect, memo } from 'react';
import patoGif from '@/assets/pato.webp';
import bannerImage from '@/assets/banner.webp';
import cityImage from '@/assets/city.webp';
import { AvatarSpeech } from './AvatarSpeech';
import { SpotifyActivity } from './SpotifyActivity';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { PROFILE_INFO, PROFILE_SKILLS } from '@/data/portfolio';
import { handleDownloadCV } from '@/lib/cv';
import { useSound } from '@/hooks/useSound';

type PresenceStatus = 'online' | 'idle' | 'dnd' | 'invisible';

const statuses: PresenceStatus[] = ['online', 'idle', 'dnd', 'invisible'];

const STATUS_LABELS: Record<PresenceStatus, string> = {
  online: 'En línea',
  idle: 'Ausente',
  dnd: 'No molestar',
  invisible: 'Invisible',
};

const socialLinks = [
  { icon: Github, label: 'GitHub', username: '@tuusuario', href: 'https://github.com' },
  { icon: Linkedin, label: 'LinkedIn', username: '/in/tuusuario', href: 'https://linkedin.com' },
  { icon: Twitter, label: 'Twitter / X', username: '@tuusuario', href: 'https://twitter.com' },
  { icon: Mail, label: 'Email', username: 'hola@tudominio.com', href: 'mailto:hola@tudominio.com' },
];

/**
 * Isolated subcomponent so presence updates never re-render ProfileCard or SpotifyActivity.
 * Auto-rotation stops cleanly once the visitor picks a status manually.
 */
const ProfileStatusPicker = memo(() => {
  const [status, setStatus] = useState<PresenceStatus>('online');
  const [userLocked, setUserLocked] = useState(false);

  useEffect(() => {
    if (userLocked) return;
    let timerId: number;
    const scheduleNext = () => {
      const delay = Math.random() * 4000 + 6000; // 6-10s
      timerId = window.setTimeout(() => {
        setStatus((prev) => {
          const others = statuses.filter((s) => s !== prev);
          return others[Math.floor(Math.random() * others.length)];
        });
        scheduleNext();
      }, delay);
    };
    scheduleNext();
    return () => window.clearTimeout(timerId);
  }, [userLocked]);

  const selectStatus = (next: PresenceStatus) => {
    setStatus(next);
    setUserLocked(true);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={`pressable absolute bottom-1 right-1 w-7 h-7 rounded-full z-30 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
            status === 'online'
              ? 'bg-[#23a559]'
              : status === 'idle'
                ? 'bg-[#f0b232]'
                : status === 'dnd'
                  ? 'bg-[#f23f42]'
                  : 'bg-[#80848e]'
          }`}
          style={{ boxShadow: '0 0 0 4px var(--bg-secondary)' }}
          aria-label={`Estado actual: ${STATUS_LABELS[status]}. Cambiar estado`}
          title={`Estado: ${STATUS_LABELS[status]} (clic para cambiar)`}
        >
          {status === 'idle' && (
            <Moon
              className="w-3.5 h-3.5 -ml-0.5 -mb-0.5"
              style={{ color: 'var(--bg-secondary)', fill: 'var(--bg-secondary)' }}
              aria-hidden="true"
            />
          )}
          {status === 'dnd' && (
            <span
              className="w-3 h-1 rounded-full"
              style={{ backgroundColor: 'var(--bg-secondary)' }}
            />
          )}
          {status === 'invisible' && (
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: 'var(--bg-secondary)' }}
            />
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-44 bg-[#111214] border border-white/10 text-[#dbdee1] p-1.5 shadow-2xl rounded-xl z-50"
      >
        <DropdownMenuItem
          onClick={() => selectStatus('online')}
          className="focus:bg-primary focus:text-primary-foreground cursor-pointer rounded-lg py-2 flex items-center gap-2.5"
        >
          <span className="w-3 h-3 rounded-full bg-[#23a559]" />
          <span className="font-semibold text-sm">Online</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => selectStatus('idle')}
          className="focus:bg-primary focus:text-primary-foreground cursor-pointer rounded-lg py-2 flex items-center gap-2.5"
        >
          <Moon className="w-3.5 h-3.5 text-[#f0b232] fill-[#f0b232]" aria-hidden="true" />
          <span className="font-semibold text-sm">Ausente</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => selectStatus('dnd')}
          className="focus:bg-primary focus:text-primary-foreground cursor-pointer rounded-lg py-2 flex items-center gap-2.5"
        >
          <MinusCircle className="w-3.5 h-3.5 text-[#f23f42]" aria-hidden="true" />
          <span className="font-semibold text-sm">No molestar</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => selectStatus('invisible')}
          className="focus:bg-primary focus:text-primary-foreground cursor-pointer rounded-lg py-2 flex items-center gap-2.5"
        >
          <Circle className="w-3.5 h-3.5 text-[#80848e] fill-[#80848e]" aria-hidden="true" />
          <span className="font-semibold text-sm">Invisible</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
});

ProfileStatusPicker.displayName = 'ProfileStatusPicker';

interface ProfileCardProps {
  onGoHome: () => void;
}

export const ProfileCard = ({ onGoHome }: ProfileCardProps) => {
  const { playClick } = useSound();

  return (
    <div className="profile-card discord-card overflow-hidden relative group">
      {/* Cyber City Decoration Background — Solo en desktop para ahorrar GPU y ancho de banda en móvil */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute bottom-0 left-0 w-full opacity-55 pointer-events-none z-0 transition-opacity duration-300 group-hover:opacity-70"
        style={{
          height: 'calc(100% - 140px)',
          backgroundImage: `url(${cityImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'bottom center',
          backgroundRepeat: 'no-repeat',
          maskImage:
            'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.75) 25%, rgba(0,0,0,0.35) 60%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.75) 25%, rgba(0,0,0,0.35) 60%, transparent 100%)',
        }}
      />

      {/* Profile Banner — explicit <img> with fetchPriority="high" for faster LCP */}
      <div className="profile-banner relative overflow-hidden h-[120px]">
        <img
          src={bannerImage}
          alt=""
          aria-hidden="true"
          width={498}
          height={166}
          decoding="async"
          {...({ fetchpriority: 'high' } as Record<string, string>)}
          className="w-full h-full object-cover"
        />
        {/* Palette-aware bottom fade into card surface */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, var(--bg-secondary), transparent)',
          }}
        />
      </div>

      {/* Avatar Section */}
      <div className="avatar-wrapper relative z-10 -mt-[3.75rem] ml-4">
        <div className="relative inline-block overflow-visible">
          {/* Lightweight 2-layer halo: 1 static soft glow + 1 crisp GPU-rotated conic ring */}
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-full pointer-events-none opacity-45"
            style={{
              background:
                'radial-gradient(circle at center, hsl(var(--primary) / 0.6) 0%, transparent 70%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute -inset-0.5 rounded-full pointer-events-none animate-halo-spin"
            style={{
              background:
                'conic-gradient(from 0deg, var(--gradient-start), var(--gradient-end), hsl(var(--accent-cyan)), var(--gradient-start))',
            }}
          />

          {/* Avatar Pato */}
          <div className="relative z-10 p-1 rounded-full" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <img
              src={patoGif}
              alt="Avatar de Juan Diego"
              width={96}
              height={96}
              decoding="async"
              {...({ fetchpriority: 'high' } as Record<string, string>)}
              className="avatar relative z-10 w-24 h-24 object-cover rounded-full transition-transform duration-200 ease-out-expo group-hover:scale-[1.03]"
            />
          </div>

          <ProfileStatusPicker />
          <AvatarSpeech />
        </div>
      </div>

      {/* Profile Info */}
      <div className="p-4 pt-3 pb-4 relative z-10">
        <div className="mb-3">
          <h1 className="text-2xl font-extrabold text-foreground tracking-[-0.02em] flex items-center gap-2 flex-wrap">
            {PROFILE_INFO.displayName}
            <span className="text-xs bg-accent-blue/15 text-accent-blue px-2 py-0.5 rounded-md border border-accent-blue/25 font-mono font-semibold">
              {PROFILE_INFO.badge}
            </span>
          </h1>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted-foreground text-sm mt-1">
            <span className="font-medium text-foreground/85">{PROFILE_INFO.fullName}</span>
            <span
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[var(--bg-tertiary)] text-xs font-mono font-semibold text-foreground/90 tabular-nums"
              title="Nivel unificado con Leaderboard / Stats"
            >
              <Sword className="w-3 h-3 text-accent-yellow" aria-hidden="true" />
              LVL {PROFILE_INFO.level}
              <Shield className="w-3 h-3 text-accent-blue" aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="h-px bg-border/70 my-3.5" />

        {/* Action Buttons — Palette-aware + WCAG AA contrast + wired handlers */}
        <div className="flex gap-2 mb-3.5">
          <Button
            type="button"
            size="sm"
            onClick={() => {
              playClick();
              void handleDownloadCV();
            }}
            className="pressable flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold gap-2 h-10 px-4 shadow-md"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Descargar CV</span>
          </Button>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                size="icon"
                variant="secondary"
                onClick={() => {
                  playClick();
                  onGoHome();
                }}
                aria-label="Volver al inicio"
                className="pressable h-10 w-10 bg-[var(--bg-tertiary)] hover:bg-muted text-foreground hover:text-primary border border-border/60"
              >
                <Home className="w-4 h-4" aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent className="bg-[#111214] text-white border border-white/10 text-xs font-semibold">
              Volver al inicio
            </TooltipContent>
          </Tooltip>
        </div>

        {/* Status Quote */}
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs sm:text-sm mb-3.5 border border-border/60"
          style={{ backgroundColor: 'var(--bg-tertiary)' }}
        >
          <Terminal className="w-3.5 h-3.5 shrink-0 text-primary" aria-hidden="true" />
          <span className="text-foreground/95 leading-snug">{PROFILE_INFO.statusText}</span>
        </div>

        <div className="h-px bg-border/70 my-3.5" />

        {/* Bio Section */}
        <div className="mb-4">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
            Sobre mí
          </h2>
          <p className="text-sm text-foreground/85 leading-relaxed font-normal">
            {PROFILE_INFO.bio}
          </p>
        </div>

        {/* Member Since */}
        <div className="mb-4">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
            Member since
          </h2>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-foreground/85">
            <div className="flex items-center gap-1.5">
              <Github className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
              <span>{PROFILE_INFO.githubSince}</span>
            </div>
            <span className="text-muted-foreground" aria-hidden="true">•</span>
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded bg-primary text-primary-foreground flex items-center justify-center">
                <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
              </span>
              <span>{PROFILE_INFO.nitroSince}</span>
            </div>
          </div>
        </div>

        {/* Spotify Activity */}
        <div className="mb-4">
          <SpotifyActivity />
        </div>

        <div className="h-px bg-border/70 my-3.5" />

        {/* Tecnologías */}
        <div className="mb-4">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
            Tecnologías
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {PROFILE_SKILLS.map((skill) => (
              <Tooltip key={skill.name}>
                <TooltipTrigger asChild>
                  <span className="role-tag-animate inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--bg-tertiary)] text-xs font-medium border border-border/50 hover:border-primary/50 transition-colors duration-150 cursor-default">
                    <span
                      className="w-2 h-2 rounded-sm shrink-0"
                      style={{ backgroundColor: `hsl(var(--accent-${skill.accent}))` }}
                    />
                    <span className="text-foreground/90">{skill.name}</span>
                  </span>
                </TooltipTrigger>
                <TooltipContent
                  side="top"
                  className="bg-[#111214] text-white border border-white/10 shadow-xl text-xs font-semibold py-1.5 px-2.5"
                >
                  {skill.name}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>

        <div className="h-px bg-border/70 my-3.5" />

        {/* Social Links */}
        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
            Find me on
          </h2>
          <div className="space-y-2">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="social-link social-animate group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <link.icon
                  className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors duration-150 shrink-0"
                  aria-hidden="true"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-sm text-foreground font-semibold group-hover:text-primary transition-colors duration-150 block leading-tight">
                    {link.label}
                  </span>
                  <p className="text-xs text-muted-foreground truncate">{link.username}</p>
                </div>
                <ExternalLink
                  className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors duration-150 shrink-0"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
