import { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, GraduationCap, Calendar, Award } from 'lucide-react';
import { educationData } from '../data';

const coursesDetails = [
  { code: 'CSE 110', name: 'Object-Oriented Programming', focus: 'Encapsulation, Polymorphism, Inheritance, Exception Handling, OOP Design Patterns (Java)' },
  { code: 'CSE 220', name: 'Data Structures', focus: 'Arrays, Linked Lists, Stacks, Queues, Trees, Graphs, Hashing, Recursion, Time Complexity' },
  { code: 'CSE 221', name: 'Algorithms', focus: 'Divide & Conquer, Greedy Paradigms, Dynamic Programming, Graph Traversals (BFS, DFS, Dijkstra, Prim)' },
  { code: 'CSE 321', name: 'Operating Systems', focus: 'Process Scheduling, Threads, Memory Management, Virtual Memory, Concurrency, Deadlocks' },
  { code: 'CSE 370', name: 'Database Management Systems', focus: 'Relational Model, SQL Queries, Normalization (1NF to BCNF), Transaction Control (ACID), Indexing' },
  { code: 'CSE 421', name: 'Artificial Intelligence', focus: 'Heuristic Search, Adversarial Games (Alpha-Beta), Knowledge Representation, Logic Agents, Bayes Nets' },
  { code: 'CSE 422', name: 'Machine Learning', focus: 'Regression, Decision Trees, SVMs, Neural Networks, K-Means Clustering, Gradient Descent, Scikit-Learn' }
];

export default function Education() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="education" className="py-24 px-6 border-t border-border-thin/60 bg-warm-bg">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="space-y-2" id="education-header">
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent-green font-bold">02 / Academic Background</span>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tighter text-primary-text">
            Education
          </h2>
          <div className="h-[2px] w-12 bg-accent-green" />
        </div>

        {/* Education Timeline / Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="education-grid">
          {/* Timeline Node */}
          <div className="lg:col-span-5 relative pl-8 space-y-10" id="education-left">
            {/* Background vertical timeline line */}
            <div className="absolute left-8 top-4 bottom-4 w-[2px] bg-border-thin/40 -translate-x-1/2 pointer-events-none" />

            {/* Glowing active track segment */}
            <motion.div 
              className="absolute left-8 top-4 w-[2px] bg-gradient-to-b from-accent-green via-accent-green to-accent-green/20 -translate-x-1/2 pointer-events-none"
              initial={{ height: "40%" }}
              animate={{
                // If B.Sc is hovered (index 0, top card): fill to first dot (approx 20%)
                // If HSC is hovered (index 1, bottom card): fill to bottom (100%)
                // If nothing is hovered: elegant 40% height as an ambient baseline
                height: hoveredIndex === null ? "40%" : 
                        hoveredIndex === 0 ? "20%" : "100%"
              }}
              transition={{ type: "spring", stiffness: 80, damping: 15 }}
            />

            {/* Ambient Laser Pulse traveling down the track */}
            <motion.div
              className="absolute left-8 w-[2px] h-16 bg-gradient-to-b from-transparent via-accent-green to-transparent -translate-x-1/2 pointer-events-none"
              animate={{
                top: ["0%", "100%"]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear"
              }}
            />

            {educationData.map((edu, index) => (
              <div 
                key={edu.id}
                className="relative"
                id={`education-node-${edu.id}`}
              >
                {/* Timeline Dot */}
                <motion.div 
                  className="absolute left-0 top-6 -translate-x-1/2 rounded-full bg-surface-white border-2 border-yellow-500 flex items-center justify-center z-10 shadow-sm cursor-pointer"
                  animate={{
                    scale: hoveredIndex === index ? 1.35 : 1,
                    boxShadow: hoveredIndex === index 
                      ? "0 0 16px rgba(234, 179, 8, 0.7)" 
                      : "0 1px 3px rgba(0,0,0,0.1)",
                    borderColor: hoveredIndex === index ? "#eab308" : "#eab308"
                  }}
                  whileHover={{ scale: 1.35 }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  style={{ width: 16, height: 16 }}
                >
                  <motion.div 
                    className="rounded-full bg-yellow-500"
                    animate={{
                      scale: hoveredIndex === index ? 1.25 : 1
                    }}
                    style={{ width: 6, height: 6 }}
                  />
                  
                  {/* Connected ripple pulse */}
                  {hoveredIndex === index && (
                    <motion.span
                      className="absolute inset-0 rounded-full bg-yellow-500/30 pointer-events-none"
                      initial={{ scale: 0.8, opacity: 1 }}
                      animate={{ scale: 2.2, opacity: 0 }}
                      transition={{ repeat: Infinity, duration: 1.2, ease: "easeOut" }}
                    />
                  )}
                </motion.div>

                <div 
                  className="bg-surface-white p-6 rounded border border-border-thin shadow-sm hover:shadow-md hover:border-accent-green/20 transition-all duration-300 space-y-5 relative overflow-hidden group cursor-pointer"
                  id={`education-card-${edu.id}`}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-accent-green-bg rounded-bl-full -z-0 opacity-40 group-hover:opacity-60 transition-opacity" />
                  
                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="p-2 bg-accent-green-bg border border-accent-green/5 text-accent-green rounded">
                        <GraduationCap size={18} />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-accent-green font-semibold flex items-center gap-1">
                        <Calendar size={11} /> {edu.duration}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-display text-base font-bold text-primary-text leading-tight group-hover:text-accent-green transition-colors">{edu.degree}</h3>
                      <p className="font-sans text-xs font-semibold text-accent-green">{edu.institution}</p>
                      <p className="text-[11px] text-secondary-text">{edu.location}</p>
                    </div>

                    <div className="p-3 bg-accent-green-bg/50 border border-accent-green/10 rounded flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Award size={14} className="text-accent-green" />
                        <span className="text-xs font-semibold text-primary-text">
                          {edu.gpa ? "GPA" : "Cumulative CGPA"}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold text-accent-green">
                        {edu.gpa || edu.cgpa}
                      </span>
                    </div>

                    {/* Coursework list for this specific education item */}
                    {edu.courses && edu.courses.length > 0 && (
                      <div className="space-y-2 pt-2 border-t border-border-thin/40" id={`edu-courses-block-${edu.id}`}>
                        <p className="text-[10px] uppercase tracking-widest text-secondary-text font-bold">
                          Key Coursework
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {edu.courses.map((course, idx) => (
                            <span 
                              key={idx}
                              className="font-mono text-[9px] px-1.5 py-0.5 bg-warm-bg text-secondary-text rounded border border-border-thin"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Academic Catalog Coursework */}
          <div className="lg:col-span-7 space-y-6" id="education-right">
            <h3 className="font-display text-lg font-bold text-primary-text tracking-tight flex items-center gap-2 mb-2">
              <BookOpen size={18} className="text-accent-green" />
              Rigorous Coursework Catalog
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="coursework-catalog">
              {coursesDetails.map((course) => (
                <div 
                  key={course.code}
                  className="p-5 rounded border border-border-thin bg-surface-white hover:shadow-sm hover:border-accent-green/25 transition-all duration-300 flex flex-col justify-between"
                  id={`course-card-${course.code.replace(' ', '-')}`}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[10px] px-2 py-0.5 bg-warm-bg text-secondary-text rounded font-semibold border border-border-thin">
                        {course.code}
                      </span>
                    </div>
                    <h4 className="font-display text-xs font-bold text-primary-text uppercase tracking-wide">
                      {course.name}
                    </h4>
                    <p className="text-xs text-secondary-text leading-relaxed">
                      {course.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
