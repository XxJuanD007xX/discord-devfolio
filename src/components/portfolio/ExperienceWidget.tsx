import { Briefcase } from 'lucide-react';
import { EXPERIENCE_DATA } from '@/data/portfolio';

export const ExperienceWidget = () => {
  return (
    <div className="widget scroll-widget">
      <div className="widget-header">
        <Briefcase className="w-4 h-4 text-primary" aria-hidden="true" />
        <span>Experiencia</span>
      </div>

      <div className="space-y-1">
        {EXPERIENCE_DATA.map((exp) => (
          <div
            key={`${exp.title}-${exp.company}`}
            className="timeline-item timeline-animate"
          >
            <div className="timeline-dot" aria-hidden="true" />
            <div className="pb-2">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h3 className="font-bold text-foreground">{exp.title}</h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-primary/15 text-primary border border-primary/25">
                  {exp.period}
                </span>
              </div>
              <p className="text-sm font-medium text-accent-cyan mb-1.5">{exp.company}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {exp.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
