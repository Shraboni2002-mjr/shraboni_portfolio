import { FolderGit2, Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import { projectsData } from '../data';

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 border-t border-border-thin/60 bg-warm-bg">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="space-y-2" id="projects-header">
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent-green font-bold">04 / Selected Works</span>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tighter text-primary-text">
            Featured Projects
          </h2>
          <div className="h-[2px] w-12 bg-accent-green" />
        </div>

        {/* Projects Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="projects-grid">
          {projectsData.map((project) => (
            <div 
              key={project.id}
              className="bg-surface-white rounded border border-border-thin p-6 md:p-8 flex flex-col justify-between hover:shadow-md hover:border-accent-green/20 transition-all duration-300 group"
              id={`project-card-${project.id}`}
            >
              <div className="space-y-6">
                {/* Project Card Header Icons */}
                <div className="flex justify-between items-center" id={`project-card-header-${project.id}`}>
                  <div className="p-2.5 bg-accent-green-bg border border-accent-green/5 text-accent-green rounded group-hover:bg-accent-green group-hover:text-white transition-all duration-300">
                    <FolderGit2 size={18} />
                  </div>
                  
                  {/* Outbound Links */}
                  <div className="flex items-center space-x-3 text-secondary-text" id={`project-card-links-${project.id}`}>
                    {project.githubUrl && (
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hover:text-accent-green transition-colors p-1 hover:bg-warm-bg rounded"
                        title="View GitHub Repository"
                      >
                        <Github size={16} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hover:text-accent-green transition-colors p-1 hover:bg-warm-bg rounded"
                        title="Launch Interactive Demo"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title & Description */}
                <div className="space-y-3">
                  <h3 className="font-display text-base font-bold text-primary-text group-hover:text-accent-green transition-colors flex items-center gap-1.5 cursor-pointer">
                    {project.title}
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                  </h3>
                  <p className="text-xs text-secondary-text leading-relaxed text-justify">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Technologies list */}
              <div className="mt-8 pt-4 border-t border-border-thin" id={`project-card-footer-${project.id}`}>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech} 
                      className="font-mono text-[10px] text-secondary-text bg-warm-bg border border-border-thin px-2 py-0.5 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
