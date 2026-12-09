import React from 'react';
import { motion } from 'motion/react';
import { EducationStage } from '../types/portfolio';

interface EducationSectionProps {
  education: EducationStage[];
}

export const EducationSection: React.FC<EducationSectionProps> = ({ education }) => {
  return (
    <section id="education" className="py-16 md:py-20 border-t border-[#1C1C22]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <p className="font-mono text-xs text-[#F2B705] mb-2.5 tabular-nums">
              03. Education Journey
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#F4F4F5]"
              style={{ textWrap: 'balance' }}
            >
              Academic milestones &amp; VNSGU BCA
            </h2>
          </div>

          <p className="text-sm text-[#A1A1AA] max-w-md">
            Consistent academic progression from secondary schooling through all six
            semesters of BCA at Veer Narmad South Gujarat University (VNSGU).
          </p>
        </div>

        {/* Hairline Editorial Ledger */}
        <div className="border-t border-[#222228]">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="py-6 border-b border-[#222228]"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline">
                <div className="md:col-span-2">
                  <span className="font-mono text-xs text-[#F2B705] tabular-nums">
                    {edu.stage}
                  </span>
                </div>

                <div className="md:col-span-6">
                  <h3 className="font-display text-xl md:text-2xl font-semibold text-[#F4F4F5]">
                    {edu.title}
                  </h3>
                  <p className="text-sm text-[#A1A1AA] mt-1">{edu.institution}</p>
                </div>

                <div className="md:col-span-2">
                  <p className="text-xs text-[#71717A]">{edu.scoreLabel}</p>
                  <p className="font-mono text-lg font-medium text-[#F4F4F5] tabular-nums mt-0.5">
                    {edu.scoreValue}
                  </p>
                </div>

                <div className="md:col-span-2 md:text-right">
                  <p className="text-xs text-[#71717A]">Status</p>
                  <p className="font-mono text-sm font-medium text-[#F2B705] mt-0.5">
                    {edu.status}
                  </p>
                </div>
              </div>

              {/* BCA 3-Year / Sem 1 to Sem 6 Matrix */}
              {edu.semesters && edu.semesters.length > 0 && (
                <div className="mt-6 md:pl-[16.666667%]">
                  <div className="mb-5">
                    <div className="flex items-center justify-between text-xs text-[#71717A] mb-2">
                      <span>Six-Semester Degree Progression</span>
                      <span className="font-mono text-[#F2B705] tabular-nums">
                        6 / 6 Cleared
                      </span>
                    </div>
                    <div className="h-[2px] w-full bg-[#1C1C22] overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full w-full bg-[#F2B705] origin-left"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
                    {edu.semesters.map((yr) => (
                      <div key={yr.yearLabel} className="space-y-3">
                        <h4 className="font-display text-sm font-semibold text-[#E4E4E7]">
                          {yr.yearLabel}
                        </h4>
                        <div className="space-y-2">
                          {yr.items.map((sem) => (
                            <div
                              key={sem.semester}
                              className="flex items-center justify-between py-2 px-1 border-b border-[#18181E] hover:border-[#F2B705]/40 transition-colors text-sm"
                            >
                              <span className="text-[#A1A1AA] font-mono tabular-nums">
                                {sem.semester}
                              </span>
                              <span className="font-mono text-xs text-[#F2B705]">
                                {sem.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
