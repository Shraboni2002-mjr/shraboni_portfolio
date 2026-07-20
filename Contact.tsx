import { useState } from 'react';
import { Mail, Github, Linkedin, FileText, Check, Copy } from 'lucide-react';
import { socialLinks } from '../data';

interface ContactProps {
  onOpenResume: () => void;
}

export default function Contact({ onOpenResume }: ContactProps) {
  const [copied, setCopied] = useState(false);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(socialLinks.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 px-6 border-t border-border-thin/60 bg-warm-bg">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        {/* Header */}
        <div className="space-y-2" id="contact-header">
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent-green font-bold">08 / Connectivity</span>
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tighter text-primary-text">
            Connect With Me
          </h2>
          <div className="h-[2px] w-12 bg-accent-green mx-auto" />
        </div>

        {/* Short Text */}
        <p className="font-sans text-sm md:text-base text-secondary-text max-w-xl mx-auto leading-relaxed" id="contact-pitch">
          Whether you want to discuss academic research, algorithmic problem solving, student collaborations, or professional internship opportunities, feel free to reach out.
        </p>

        {/* Minimalist Contact Channels */}
        <div className="max-w-md mx-auto bg-surface-white border border-border-thin rounded p-6 shadow-sm space-y-6" id="contact-channels-container">
          {/* Email Row with interactive Copy */}
          <div className="flex items-center justify-between p-3.5 bg-warm-bg rounded border border-border-thin/60" id="contact-email-row">
            <div className="flex items-center space-x-3 text-left">
              <div className="p-2 bg-accent-green-bg border border-accent-green/5 text-accent-green rounded">
                <Mail size={16} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-mono text-secondary-text tracking-wider">Email Address</p>
                <a href={`mailto:${socialLinks.email}`} className="text-xs font-semibold text-primary-text hover:text-accent-green transition-colors">
                  {socialLinks.email}
                </a>
              </div>
            </div>

            <button
              onClick={copyEmailToClipboard}
              className="p-2 hover:bg-surface-white text-secondary-text hover:text-accent-green rounded transition-colors cursor-pointer"
              title="Copy Email Address"
              id="btn-copy-email"
            >
              {copied ? <Check size={16} className="text-accent-green" /> : <Copy size={16} />}
            </button>
          </div>

          {/* Social Links Rows */}
          <div className="grid grid-cols-3 gap-3" id="contact-social-grid">
            {/* Github */}
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center p-4 bg-warm-bg/40 border border-border-thin hover:border-accent-green/30 hover:bg-surface-white rounded transition-all duration-200 text-secondary-text hover:text-accent-green group cursor-pointer"
              id="contact-link-github"
            >
              <Github size={18} className="mb-2 group-hover:scale-105 transition-transform" />
              <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">GitHub</span>
            </a>

            {/* Linkedin */}
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center p-4 bg-warm-bg/40 border border-border-thin hover:border-accent-green/30 hover:bg-surface-white rounded transition-all duration-200 text-secondary-text hover:text-accent-green group cursor-pointer"
              id="contact-link-linkedin"
            >
              <Linkedin size={18} className="mb-2 group-hover:scale-105 transition-transform" />
              <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">LinkedIn</span>
            </a>

            {/* Resume / CV */}
            <button
              onClick={onOpenResume}
              className="flex flex-col items-center justify-center p-4 bg-accent-green-bg/60 border border-accent-green/10 hover:border-accent-green hover:bg-accent-green hover:text-white rounded transition-all duration-200 text-accent-green group cursor-pointer"
              id="contact-link-resume"
            >
              <FileText size={18} className="mb-2 group-hover:scale-105 transition-transform" />
              <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">View CV</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
