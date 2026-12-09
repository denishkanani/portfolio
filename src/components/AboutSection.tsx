import React from 'react';
import { motion } from 'motion/react';
import { SlidersHorizontal } from 'lucide-react';
import { PortfolioProfile } from '../types/portfolio';

interface AboutSectionProps {
  profile: PortfolioProfile;
  onOpenEditor: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile, onOpenEditor }) => {
  return (
    <section id="about" className="py-16 md:py-20 border-t border-[#1C1C22]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* 2-Column Editorial Bio Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs text-[#F2B705] mb-3 tabular-nums">
              02. About &amp; Craft
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#F4F4F5] leading-[1.12] mb-6"
              style={{ textWrap: 'balance' }}
            >
              {profile.aboutHeadline}
            </h2>

            <button
              type="button"
              onClick={onOpenEditor}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#E4E4E7] hover:text-[#F2B705] border border-[#222228] hover:border-[#F2B705]/50 bg-[#0D0D10] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Edit My Details</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5 text-base md:text-[17px] leading-[1.7] text-[#A1A1AA]"
          >
            {profile.aboutBio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            {/* Quiet unboxed personal details summary line */}
            <div className="pt-4 border-t border-[#1C1C22] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#D4D4D8]">
              <span>{profile.name}</span>
              <span aria-hidden="true" className="text-[#52525B]">
                ·
              </span>
              <span>{profile.location}</span>
              <span aria-hidden="true" className="text-[#52525B]">
                ·
              </span>
              <span className="text-[#F2B705]">{profile.role}</span>
            </div>
          </motion.div>
        </div>

        {/* 3-Column Capability Matrix separated by hairlines (no cards within cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-[#222228]">
          {profile.capabilities.map((cap, index) => (
            <motion.div
              key={cap.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline gap-2.5 mb-3">
                  <span className="font-mono text-xs text-[#F2B705] tabular-nums">
                    {cap.index}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#F4F4F5]">
                    {cap.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#A1A1AA] mb-5">
                  {cap.description}
                </p>
              </div>

              {/* Clean unboxed skill list with typographic separators */}
              <p className="text-xs leading-relaxed text-[#D4D4D8] pt-4 border-t border-[#1A1A20]">
                {cap.skills.join(' · ')}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
