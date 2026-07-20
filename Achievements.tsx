import { Trophy, Award, Landmark, BookOpen, Globe2 } from 'lucide-react';
import { achievementsData } from '../data';

const getAchievementIcon = (type: string) => {
  switch (type) {
    case 'contest':
      return <Trophy size={18} className="text-accent-green" />;
    case 'mun':
      return <Globe2 size={18} className="text-accent-green" />;
    case 'scholarship':
      return <Landmark size={18} className="text-accent-green" />;
    default:
      return <Award size={18} className="text-accent-green" />;
  }
};

const getBadgeStyle = (type: string) => {
  switch (type) {
    case 'contest':
      return 'bg-blue-500/10 text-blue-300 border-blue-500/20';
    case 'mun':
      return 'bg-purple-500/10 text-purple-300 border-purple-500/20';
    case 'scholarship':
      return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20';
    case 'academic':
      return 'bg-amber-500/10 text-amber-300 border-amber-500/20';
    default:
      return 'bg-slate-500/10 text-slate-300 border-slate-500/20';
  }
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6 border-t border-border-thin/60 bg-surface-white">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="space-y-2" id="achievements-header">
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent-green font-bold">05 / Recognition</span>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tighter text-primary-text">
            Honors & Achievements
          </h2>
          <div className="h-[2px] w-12 bg-accent-green" />
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="achievements-grid">
          {achievementsData.map((achievement) => (
            <div 
              key={achievement.id}
              className="p-6 rounded border border-border-thin bg-warm-bg/30 hover:bg-surface-white hover:border-accent-green/35 transition-all duration-300 flex flex-col justify-between"
              id={`achievement-card-${achievement.id}`}
            >
              <div className="space-y-4">
                {/* Achievement Header */}
                <div className="flex justify-between items-start" id={`achievement-card-header-${achievement.id}`}>
                  <div className="p-2 bg-accent-green-bg border border-accent-green/5 rounded">
                    {getAchievementIcon(achievement.type)}
                  </div>
                  
                  {/* Category Badge */}
                  <span className={`font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded border ${getBadgeStyle(achievement.type)}`}>
                    {achievement.type}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-display text-sm font-bold text-primary-text tracking-tight">
                      {achievement.title}
                    </h3>
                  </div>
                  <p className="font-sans text-[11px] font-medium text-accent-green">
                    {achievement.organization}
                  </p>
                  <p className="text-xs text-secondary-text leading-relaxed text-justify">
                    {achievement.description}
                  </p>
                </div>
              </div>

              {/* Achievement Footer (Year) */}
              <div className="mt-6 pt-3 border-t border-border-thin flex justify-between items-center text-secondary-text font-mono text-[10px]" id={`achievement-card-footer-${achievement.id}`}>
                <span>Honorary Year</span>
                <span className="font-semibold text-primary-text">{achievement.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
