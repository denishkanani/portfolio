import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, SlidersHorizontal, ArrowDown } from 'lucide-react';
import { PortfolioProfile } from '../types/portfolio';

interface HeroSectionProps {
  profile: PortfolioProfile;
  introComplete: boolean;
  onNavigate: (sectionId: string) => void;
  onOpenEditor: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  introComplete,
  onNavigate,
  onOpenEditor,
}) => {
  const specialtyLinks = [
    { label: 'BCA Graduate', target: 'education' },
    { label: 'AI / ML', target: 'works' },
    { label: 'Data Scientist', target: 'about' },
  ];

  return (
    <section
      id="hero"
      className="relative pt-24 pb-12 md:pt-32 md:pb-16 overflow-hidden"
    >
      {/* Subtle architectural line-grid backdrop with soft radial fade */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.22]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 65% at 35% 25%, black 15%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 65% at 35% 25%, black 15%, transparent 80%)',
        }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="max-w-4xl">
          {/* Quiet unboxed metadata kicker */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs md:text-sm text-[#A1A1AA] mb-6"
          >
            <span>{profile.location}</span>
            <span aria-hidden="true" className="text-[#52525B]">
              ·
            </span>
            <span className="text-[#F2B705]">{profile.availability}</span>
          </motion.div>

          {/* Equal-Size Display Name Lockup with metallic architectural finish */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
              transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold tracking-tight leading-[0.98] bg-gradient-to-b from-[#FFFFFF] via-[#F4F4F5] to-[#A1A1AA] bg-clip-text text-transparent pb-1"
              style={{
                fontSize: 'clamp(3rem, 7vw, 6rem)',
                textWrap: 'balance',
              }}
            >
              {profile.name}
            </motion.h1>
          </div>

          {/* Redirecting Specialty Links Directly Below Name */}
          <motion.nav
            aria-label="Primary specialties"
            initial={{ opacity: 0, y: 14 }}
            animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 mb-8 flex flex-wrap items-center gap-x-3 gap-y-2"
          >
            {specialtyLinks.map((item, idx) => (
              <React.Fragment key={item.label}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.target)}
                  className="group inline-flex items-center gap-1 font-display text-base md:text-xl font-medium text-[#F2B705] hover:text-[#FFD038] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded-sm"
                >
                  <span className="border-b border-transparent group-hover:border-[#FFD038] transition-colors">
                    {item.label}
                  </span>
                  <ArrowUpRight className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                {idx < specialtyLinks.length - 1 && (
                  <span aria-hidden="true" className="text-[#52525B] text-lg">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </motion.nav>

          {/* Editorial Headline & Lead Copy */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-xl md:text-2xl font-medium text-[#E4E4E7] leading-[1.35] max-w-3xl mb-4"
            style={{ textWrap: 'balance' }}
          >
            {profile.heroHeadline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="text-base md:text-[17px] leading-[1.68] text-[#A1A1AA] max-w-[62ch] mb-10"
          >
            {profile.heroSubheadline}
          </motion.p>

          {/* Primary CTA + Secondary Customize Action + Gentle Scroll Cue */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-between gap-6"
          >
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('works')}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold bg-[#F2B705] text-[#050505] rounded-xl hover:bg-[#FFD038] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] focus-visible:ring-[#F2B705]"
              >
                <span>Explore Repositories</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onOpenEditor}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#D4D4D8] hover:text-[#F2B705] border border-[#222228] hover:border-[#F2B705]/50 bg-[#0D0D10] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Customize My Details</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('works')}
              className="hidden sm:inline-flex items-center gap-2 text-xs text-[#71717A] hover:text-[#F2B705] transition-colors cursor-pointer"
            >
              <span>Scroll to explore</span>
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </motion.span>
            </button>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Metric Strip Below Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 pt-8 border-t border-[#222228] grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {profile.metrics.map((metric, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="font-mono text-3xl md:text-4xl font-medium tracking-tight text-[#F4F4F5] tabular-nums">
                {metric.value}
              </span>
              <span className="text-xs md:text-sm text-[#A1A1AA] mt-2">
                {metric.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
