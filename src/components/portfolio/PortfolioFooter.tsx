import { Heart, Code2, Coffee, Github } from 'lucide-react';
import { PROFILE_INFO } from '@/data/portfolio';

export const PortfolioFooter = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      className="mt-4 rounded-2xl border px-4 py-4 sm:px-5 shadow-md"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'color-mix(in srgb, var(--border-palette) 55%, transparent)',
      }}
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
        <div className="flex items-center justify-center flex-wrap gap-2 text-xs text-muted-foreground">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: 'hsl(var(--accent-green))' }}
            aria-hidden="true"
          />
          <span className="flex items-center gap-1 flex-wrap justify-center">
            Construido con{' '}
            <Heart
              className="w-3.5 h-3.5"
              style={{ color: 'hsl(var(--accent-pink))' }}
              fill="currentColor"
              aria-hidden="true"
            />
            ,{' '}
            <Code2
              className="w-3.5 h-3.5"
              style={{ color: 'hsl(var(--accent-blue))' }}
              aria-hidden="true"
            />{' '}
            &amp;{' '}
            <Coffee
              className="w-3.5 h-3.5"
              style={{ color: 'hsl(var(--accent-orange))' }}
              aria-hidden="true"
            />
          </span>
        </div>

        <div className="text-xs font-mono text-muted-foreground">
          <span>© {year} {PROFILE_INFO.displayName}</span>
          <span className="mx-1.5" aria-hidden="true">·</span>
          <span>Discord-flavored portfolio</span>
        </div>

        <a
          href={PROFILE_INFO.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-1.5 py-1"
        >
          <Github className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Source code</span>
        </a>
      </div>
    </footer>
  );
};
