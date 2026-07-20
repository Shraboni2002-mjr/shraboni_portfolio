import { X, Printer, Download, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { personalInfo, educationData, skillsData, projectsData, achievementsData, certificatesData, extracurricularsData, socialLinks } from '../data';

interface InteractiveResumeProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InteractiveResume({ isOpen, onClose }: InteractiveResumeProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-primary-text/40 backdrop-blur-sm flex items-center justify-center p-4 print:p-0 print:bg-white print:relative print:z-0">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.25 }}
        className="bg-surface-white w-full max-w-4xl rounded-lg shadow-xl overflow-hidden flex flex-col h-[90vh] print:h-auto print:shadow-none print:rounded-none"
        id="resume-modal-container"
      >
        {/* Header - Hidden on Print */}
        <div className="px-6 py-4 border-b border-border-thin flex justify-between items-center bg-warm-bg print:hidden" id="resume-modal-header">
          <div>
            <h3 className="font-display font-semibold text-primary-text text-base">Curriculum Vitae</h3>
            <p className="text-xs text-secondary-text">LaTeX Academic Layout • Ready for PDF Export</p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrint}
              className="flex items-center space-x-1 px-3 py-1.5 bg-accent-green hover:bg-accent-green-light text-white text-xs font-medium rounded transition-colors cursor-pointer"
              id="btn-print-resume"
            >
              <Printer size={14} />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-stone-200 text-secondary-text hover:text-primary-text rounded transition-colors cursor-pointer"
              aria-label="Close CV Modal"
              id="btn-close-resume"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Scrollable CV Document Body */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12 bg-white print:overflow-visible print:p-0" id="resume-printable-content">
          <div className="max-w-[210mm] mx-auto text-stone-900 print:text-black">
            {/* CV Header */}
            <div className="text-center pb-6 border-b border-stone-800/10 mb-6">
              <h1 className="font-display text-3xl font-bold tracking-tight text-stone-900 mb-1">{personalInfo.name}</h1>
              <p className="font-sans text-xs uppercase tracking-widest text-accent-green font-semibold mb-2 print:text-stone-700">{personalInfo.title}</p>
              
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-secondary-text print:text-stone-600 font-mono">
                <span>{personalInfo.location}</span>
                <span>•</span>
                <a href={`mailto:${socialLinks.email}`} className="hover:text-accent-green transition-colors">{socialLinks.email}</a>
                <span>•</span>
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent-green transition-colors flex items-center gap-0.5">
                  {socialLinks.github.replace('https://', '').replace('www.', '')}
                </a>
                <span>•</span>
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent-green transition-colors flex items-center gap-0.5">
                  {socialLinks.linkedin.replace('https://', '').replace('www.', '')}
                </a>
              </div>
            </div>

            {/* Profile Section */}
            <div className="mb-6">
              <h2 className="font-display text-sm uppercase tracking-widest text-accent-green font-semibold border-b border-stone-200 pb-1 mb-2 print:text-stone-800">
                Academic Statement & Profile
              </h2>
              <p className="text-xs text-secondary-text leading-relaxed text-justify print:text-stone-700">
                {personalInfo.bio}
              </p>
            </div>

            {/* Grid structure for two-column resume parts or sequential LaTeX style */}
            {/* Education */}
            <div className="mb-6">
              <h2 className="font-display text-sm uppercase tracking-widest text-accent-green font-semibold border-b border-stone-200 pb-1 mb-3 print:text-stone-800">
                Education
              </h2>
              {educationData.map((edu) => (
                <div key={edu.id} className="text-xs">
                  <div className="flex justify-between font-semibold text-stone-900 mb-1">
                    <span>{edu.degree}</span>
                    <span className="font-mono text-[11px] font-normal text-secondary-text print:text-stone-700">{edu.duration}</span>
                  </div>
                  <div className="flex justify-between text-secondary-text print:text-stone-700 mb-2 font-medium">
                    <span>{edu.institution} • <span className="italic">{edu.location}</span></span>
                    <span className="font-semibold text-accent-green">
                      {edu.gpa ? "GPA" : "Cumulative CGPA"}: {edu.gpa || edu.cgpa}
                    </span>
                  </div>
                  <div className="mt-1.5">
                    <span className="font-semibold text-stone-950">Core Coursework: </span>
                    <span className="text-secondary-text print:text-stone-600">{edu.courses.join(', ')}.</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Technical Skills */}
            <div className="mb-6">
              <h2 className="font-display text-sm uppercase tracking-widest text-accent-green font-semibold border-b border-stone-200 pb-1 mb-3 print:text-stone-800">
                Technical Competencies
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs">
                {skillsData.map((cat) => (
                  <div key={cat.id} className="flex items-start">
                    <span className="font-semibold text-stone-950 w-36 shrink-0">{cat.category}:</span>
                    <span className="text-secondary-text print:text-stone-700">{cat.skills.join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic Projects */}
            <div className="mb-6">
              <h2 className="font-display text-sm uppercase tracking-widest text-accent-green font-semibold border-b border-stone-200 pb-1 mb-3 print:text-stone-800">
                Academic & Engineering Projects
              </h2>
              <div className="space-y-3">
                {projectsData.map((proj) => (
                  <div key={proj.id} className="text-xs">
                    <div className="flex justify-between font-semibold text-stone-900 mb-0.5">
                      <span>{proj.title}</span>
                      {proj.githubUrl && (
                        <span className="font-mono text-[10px] text-accent-green font-normal print:hidden">
                          {proj.githubUrl.replace('https://', '')}
                        </span>
                      )}
                    </div>
                    <p className="text-secondary-text print:text-stone-700 leading-relaxed text-justify mb-1">
                      {proj.description}
                    </p>
                    <div className="text-[11px]">
                      <span className="font-semibold text-stone-950">Technologies:</span>{' '}
                      <span className="font-mono text-secondary-text print:text-stone-600">{proj.technologies.join(', ')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="mb-6">
              <h2 className="font-display text-sm uppercase tracking-widest text-accent-green font-semibold border-b border-stone-200 pb-1 mb-3 print:text-stone-800">
                Honors & Achievements
              </h2>
              <div className="space-y-2">
                {achievementsData.map((ach) => (
                  <div key={ach.id} className="text-xs flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <span className="font-semibold text-stone-900">{ach.title}</span>{' '}
                      <span className="text-secondary-text font-medium">• {ach.organization}</span>
                      <p className="text-[11px] text-secondary-text print:text-stone-600 mt-0.5">{ach.description}</p>
                    </div>
                    <span className="font-mono text-[11px] text-secondary-text print:text-stone-700 shrink-0">{ach.year}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Extracurricular Activities */}
            <div>
              <h2 className="font-display text-sm uppercase tracking-widest text-accent-green font-semibold border-b border-stone-200 pb-1 mb-3 print:text-stone-800">
                Leadership & Extracurricular Activities
              </h2>
              <div className="space-y-3">
                {extracurricularsData.map((extra) => (
                  <div key={extra.id} className="text-xs">
                    <div className="flex justify-between font-semibold text-stone-900 mb-0.5">
                      <span>{extra.title || extra.role}</span>
                      {extra.duration && (
                        <span className="font-mono text-[11px] font-normal text-secondary-text print:text-stone-700">{extra.duration}</span>
                      )}
                    </div>
                    <div className="text-accent-green font-medium mb-1">{extra.organization}</div>
                    <p className="text-[11px] text-secondary-text print:text-stone-700 leading-relaxed">
                      {extra.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
