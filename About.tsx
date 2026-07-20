import { motion } from 'motion/react';
import { BookOpen, Brain, Code, Lightbulb } from 'lucide-react';

const coreValues = [
  {
    icon: <Brain size={18} className="text-accent-green" />,
    title: 'Theoretical Curiosity',
    description: 'Fascinated by the mathematical underpinnings of Artificial Intelligence and Machine Learning, with a desire to bridge the gap between abstract theory and algorithmic code.'
  },
  {
    icon: <Code size={18} className="text-accent-green" />,
    title: 'Rigorous Engineering',
    description: 'Believer in writing clean, well-reasoned, and self-documenting code. Enthusiastic about data structures, normalization principles, and system modularity.'
  },
  {
    icon: <BookOpen size={18} className="text-accent-green" />,
    title: 'Continuous Growth',
    description: 'Approaching education as an active, self-driven endeavor. Developing a depth of understanding through research, independent study, and peer peer workshops.'
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 border-t border-border-thin/60 bg-surface-white">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Title */}
        <div className="space-y-2" id="about-header">
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent-green font-bold">01 / Profile</span>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tighter text-primary-text">
            About Me
          </h2>
          <div className="h-[2px] w-12 bg-accent-green" />
        </div>

        {/* Section Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="about-grid">
          {/* Main Narrative */}
          <div className="lg:col-span-7 space-y-6 text-base text-secondary-text leading-relaxed font-sans" id="about-narrative">
            <p>
              My journey in Computer Science and Engineering began with a simple question:{' '}
              <span className="text-primary-text font-medium">how can we model intelligence to solve computational problems?</span>{' '}
              This curiosity evolved into a dedicated academic path. As an undergraduate student, I immerse myself in the core systems, paradigms, and logic that make modern computing possible.
            </p>
            <p>
              I am particularly drawn to Artificial Intelligence and Machine Learning. Rather than treating deep networks as black boxes, I am excited to study their algorithmic foundations—from basic multivariate calculus and regression frameworks to advanced optimization models.
            </p>
            <p>
              My academic philosophy centers around <span className="text-primary-text font-medium">disciplined exploration</span>. I believe the best way to consolidate textbook theories is by building functional, robust software projects. Whether analyzing complex database constraints or building visual pathfinders, I approach every engineering problem with patience, rigor, and a commitment to learn.
            </p>
          </div>

          {/* Core Values / Focus Cards */}
          <div className="lg:col-span-5 space-y-6" id="about-values">
            <h3 className="font-display text-lg font-bold text-primary-text tracking-tight mb-4 flex items-center gap-2">
              <Lightbulb size={18} className="text-accent-green" />
              Academic Philosophy
            </h3>
            
            <div className="space-y-4">
              {coreValues.map((value, idx) => (
                <div 
                  key={idx}
                  className="p-5 rounded border border-border-thin bg-warm-bg hover:border-accent-green/30 hover:bg-surface-white transition-all duration-300"
                  id={`about-value-card-${idx}`}
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="p-1.5 bg-accent-green-bg rounded border border-accent-green/5">
                      {value.icon}
                    </div>
                    <h4 className="font-display text-sm font-semibold text-primary-text">{value.title}</h4>
                  </div>
                  <p className="text-xs text-secondary-text leading-relaxed pl-1.5">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
