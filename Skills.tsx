import { Terminal, Globe, Brain, Cpu, Database } from 'lucide-react';
import { skillsData } from '../data';

const getCategoryIcon = (id: string) => {
  switch (id) {
    case 'skill-cat-1':
      return <Terminal size={18} className="text-accent-green" />;
    case 'skill-cat-2':
      return <Globe size={18} className="text-accent-green" />;
    case 'skill-cat-3':
      return <Brain size={18} className="text-accent-green" />;
    default:
      return <Cpu size={18} className="text-accent-green" />;
  }
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 border-t border-border-thin/60 bg-surface-white">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="space-y-2" id="skills-header">
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent-green font-bold">03 / Core Competencies</span>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tighter text-primary-text">
            Skills & Toolkit
          </h2>
          <div className="h-[2px] w-12 bg-accent-green" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="skills-grid">
          {skillsData.map((category) => (
            <div 
              key={category.id}
              className="p-6 md:p-8 rounded border border-border-thin bg-warm-bg/50 hover:bg-surface-white hover:border-accent-green/30 transition-all duration-300 space-y-6"
              id={`skill-category-card-${category.id}`}
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3 pb-4 border-b border-border-thin/60">
                <div className="p-2 bg-accent-green-bg border border-accent-green/5 rounded">
                  {getCategoryIcon(category.id)}
                </div>
                <h3 className="font-display text-sm uppercase tracking-wider font-bold text-primary-text">
                  {category.category}
                </h3>
              </div>

              {/* Skill Pills */}
              <div className="flex flex-wrap gap-2" id={`skill-pills-${category.id}`}>
                {category.skills.map((skill) => {
                  const isLearning = skill.toLowerCase().includes('learning');
                  return (
                    <span
                      key={skill}
                      className={`font-mono text-xs px-3 py-1.5 rounded transition-all duration-200 ${
                        isLearning
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 font-medium'
                          : 'bg-surface-white text-primary-text border border-border-thin hover:border-accent-green hover:text-accent-green'
                      }`}
                      id={`skill-pill-${skill.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    >
                      {skill}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
