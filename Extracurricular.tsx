import { HeartHandshake, Users, Award, Calendar, Layers, Globe, Music } from 'lucide-react';
import { extracurricularsData } from '../data';

const getActivityIcon = (icon?: string, title?: string, role?: string) => {
  if (icon) {
    switch (icon.toLowerCase()) {
      case 'globe':
        return <Globe size={18} className="text-accent-green" />;
      case 'music':
        return <Music size={18} className="text-accent-green" />;
      case 'users':
        return <Users size={18} className="text-accent-green" />;
    }
  }

  const textToSearch = (title || role || '').toLowerCase();
  if (textToSearch.includes('lead') || textToSearch.includes('instructor')) {
    return <Layers size={18} className="text-accent-green" />;
  }
  if (textToSearch.includes('coordinator') || textToSearch.includes('team')) {
    return <Users size={18} className="text-accent-green" />;
  }
  return <HeartHandshake size={18} className="text-accent-green" />;
};

export default function Extracurricular() {
  return (
    <section id="extracurricular" className="py-24 px-6 border-t border-border-thin/60 bg-surface-white">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="space-y-2" id="extracurricular-header">
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent-green font-bold">07 / Engagement</span>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tighter text-primary-text">
            Extracurricular Activities
          </h2>
          <div className="h-[2px] w-12 bg-accent-green" />
        </div>

        {/* Extracurricular Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="extracurricular-grid">
          {extracurricularsData.map((activity) => (
            <div 
              key={activity.id}
              className="p-6 md:p-8 rounded border border-border-thin bg-warm-bg/30 hover:bg-surface-white hover:border-accent-green/35 transition-all duration-300 flex flex-col justify-between group"
              id={`activity-card-${activity.id}`}
            >
              <div className="space-y-4">
                {/* Header Icons */}
                <div className="flex justify-between items-center" id={`activity-card-header-${activity.id}`}>
                  <div className="p-2.5 bg-accent-green-bg border border-accent-green/5 text-accent-green rounded group-hover:bg-accent-green group-hover:text-white transition-all duration-300">
                    {getActivityIcon(activity.icon, activity.title, activity.role)}
                  </div>
                  
                  {activity.duration && (
                    <span className="font-mono text-[10px] uppercase tracking-wider text-secondary-text flex items-center gap-1">
                      <Calendar size={11} /> {activity.duration}
                    </span>
                  )}
                </div>

                {/* Role & Org */}
                <div className="space-y-1">
                  <h3 className="font-display text-sm font-bold text-primary-text leading-tight group-hover:text-accent-green transition-colors">
                    {activity.title || activity.role}
                  </h3>
                  <p className="font-sans text-xs font-semibold text-accent-green">
                    {activity.organization}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs text-secondary-text leading-relaxed text-justify">
                  {activity.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
