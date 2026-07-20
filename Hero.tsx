import { motion } from 'motion/react';
import { ArrowDown, GraduationCap, Sparkles } from 'lucide-react';
import { personalInfo } from '../data';

interface HeroProps {
  onOpenResume: () => void;
  onViewProjects: () => void;
}

export default function Hero({ onOpenResume, onViewProjects }: HeroProps) {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center relative pt-24 pb-12 md:py-20 px-6 max-w-5xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-center" id="hero-layout">
        {/* Left Side Content */}
        <div className="md:col-span-7 space-y-8" id="hero-content">
          {/* Subtle academic badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="inline-flex items-center space-x-2 px-3 py-1 bg-accent-green-bg border border-accent-green/10 text-accent-green rounded-full text-xs font-mono tracking-wide"
            id="hero-academic-badge"
          >
            <GraduationCap size={13} className="shrink-0" />
            <span>CSE Undergraduate Student</span>
          </motion.div>

          {/* Name and Designation */}
          <div className="space-y-6" id="hero-titles">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-black text-primary-text tracking-tighter leading-[0.95] uppercase"
              id="hero-name"
            >
              Shraboni<br />
              Majumder<br />
              <span className="text-accent-green">Borsha</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
              className="font-display text-base md:text-lg text-secondary-text font-semibold uppercase tracking-wider"
              id="hero-tagline"
            >
              {personalInfo.title}
            </motion.p>
          </div>

          {/* Brief Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
            className="max-w-2xl space-y-4"
            id="hero-description-block"
          >
            <div className="h-[1px] w-12 bg-accent-green/40 my-6" />
            <p className="font-sans text-sm md:text-base text-secondary-text leading-relaxed">
              {personalInfo.bio}
            </p>
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
            className="flex flex-wrap gap-4 pt-2"
            id="hero-action-buttons"
          >
            <button
              onClick={onOpenResume}
              className="px-8 py-4 bg-accent-green hover:bg-accent-green-light text-[#0F172A] text-xs font-bold uppercase tracking-wider transition-colors duration-250 cursor-pointer"
              id="hero-btn-resume"
            >
              Curriculum Vitae
            </button>
            <button
              onClick={onViewProjects}
              className="px-8 py-4 bg-transparent hover:bg-primary-text hover:text-surface-white text-primary-text text-xs font-bold uppercase tracking-wider border border-primary-text transition-colors duration-250 cursor-pointer"
              id="hero-btn-projects"
            >
              Featured Projects
            </button>
          </motion.div>
        </div>

        {/* Right Side Profile Picture Container */}
        <div className="md:col-span-5 flex justify-center items-center" id="hero-image-side">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="relative group w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80"
            id="profile-image-wrapper"
          >
            {/* Elegant decorative background frame with yellow/green accents */}
            <div className="absolute -inset-3 rounded-2xl border-2 border-dashed border-yellow-500/30 group-hover:border-yellow-500/60 group-hover:rotate-3 transition-all duration-500 -z-10" />
            
            {/* Soft backdrop glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-green/10 via-yellow-500/5 to-transparent rounded-2xl filter blur-xl group-hover:scale-105 transition-all duration-500 -z-10" />

            {/* Custom offset decorative blocks */}
            <div className="absolute bottom-4 -right-4 w-12 h-12 bg-yellow-500/10 border border-yellow-500/20 rounded-lg group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500 -z-10" />
            <div className="absolute top-4 -left-4 w-8 h-8 bg-accent-green-bg border border-accent-green/20 rounded-full group-hover:-translate-x-2 group-hover:-translate-y-2 transition-transform duration-500 -z-10" />

            {/* Main Image Frame */}
            <div className="w-full h-full rounded-2xl overflow-hidden border border-border-thin shadow-lg bg-surface-white relative">
              <img
                src="https://i.imgur.com/SwU3lRD.jpeg"
                alt="Shraboni Majumder Borsha"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
              />
              {/* Overlay shading gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent opacity-60" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Understated scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-10 left-6 hidden md:flex items-center space-x-2 text-xs text-secondary-text font-mono"
        id="hero-scroll-indicator"
      >
        <ArrowDown size={14} className="animate-bounce" />
        <span>Scroll to Explore Academic Work</span>
      </motion.div>
    </section>
  );
}
