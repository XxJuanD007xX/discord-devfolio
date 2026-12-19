import { GraduationCap, Award } from 'lucide-react';
import { EDUCATION_DATA } from '@/data/portfolio';

export const EducationWidget = () => {
  return (
    <div className="widget scroll-widget">
      <div className="widget-header">
        <GraduationCap className="w-4 h-4 text-primary" aria-hidden="true" />
        <span>Educación &amp; Certificaciones</span>
      </div>

      <div className="space-y-2.5">
        {EDUCATION_DATA.map((item) => (
          <div
            key={item.title}
            className="timeline-animate flex items-start gap-3 p-3.5 rounded-xl border border-border/50 bg-[var(--bg-main)] hover:border-border transition-colors duration-150"
          >
            <div
              className="p-2 rounded-lg shrink-0"
              style={{
                backgroundColor:
                  item.type === 'degree'
                    ? 'hsl(var(--primary) / 0.15)'
                    : 'hsl(var(--accent-yellow) / 0.15)',
              }}
            >
              {item.type === 'degree' ? (
                <GraduationCap className="w-4 h-4 text-primary" aria-hidden="true" />
              ) : (
                <Award className="w-4 h-4 text-accent-yellow" aria-hidden="true" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground text-sm leading-snug">
                {item.title}
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">{item.institution}</p>
            </div>
            <span className="text-xs font-mono text-muted-foreground shrink-0 tabular-nums">
              {item.year}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
