import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { socialLinks, personalInfo } from '../data';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="py-12 px-6 border-t border-border-thin bg-surface-white text-secondary-text" id="footer-section">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6" id="footer-container">
        {/* Left Side: Initials & Copyright */}
        <div className="space-y-1 text-center md:text-left" id="footer-copyright-block">
          <p className="font-display font-bold text-sm text-primary-text tracking-tight">
            {personalInfo.name}
          </p>
          <p className="font-sans text-[11px]">
            &copy; {new Date().getFullYear()} • CSE Undergraduate Academic Portfolio.
          </p>
        </div>

        {/* Right Side: Social links & Back-to-top */}
        <div className="flex items-center space-x-6" id="footer-actions">
          {/* Quick social links */}
          <div className="flex items-center space-x-4" id="footer-social-icons">
            <a 
              href={`mailto:${socialLinks.email}`} 
              className="hover:text-accent-green transition-colors"
              aria-label="Send email"
            >
              <Mail size={16} />
            </a>
            <a 
              href={socialLinks.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-accent-green transition-colors"
              aria-label="Visit GitHub Profile"
            >
              <Github size={16} />
            </a>
            <a 
              href={socialLinks.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-accent-green transition-colors"
              aria-label="Visit LinkedIn Profile"
            >
              <Linkedin size={16} />
            </a>
          </div>

          <div className="h-4 w-[1px] bg-border-thin" />

          {/* Smooth scroll to top */}
          <button
            onClick={scrollToTop}
            className="p-2 hover:bg-stone-100 text-secondary-text hover:text-accent-green rounded-full transition-colors cursor-pointer flex items-center justify-center border border-border-thin shadow-sm"
            title="Scroll to Top"
            id="btn-scroll-top"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
