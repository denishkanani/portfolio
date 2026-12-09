import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface IntroCurtainProps {
  name: string;
  onComplete: () => void;
}

export const IntroCurtain: React.FC<IntroCurtainProps> = ({
  name,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'reveal' | 'exit' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'reveal';
  });

  const [counter, setCounter] = useState(0);

  useEffect(() => {
    if (phase === 'done') {
      onComplete();
      return;
    }

    let rafId = 0;
    const duration = 1150;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounter(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setPhase('exit'), 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [phase, onComplete]);

  if (phase === 'done') return null;

  return (
    <AnimatePresence
      onExitComplete={() => {
        setPhase('done');
        onComplete();
      }}
    >
      {phase === 'reveal' && (
        <motion.div
          key="intro-curtain"
          initial={{ y: '0%' }}
          exit={{
            y: '-100%',
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] bg-[#050505] flex flex-col justify-between p-6 md:p-12 overflow-hidden select-none"
        >
          {/* Top hairline row */}
          <div className="flex items-center justify-between text-xs text-[#71717A]">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="font-mono tabular-nums text-[#A1A1AA]"
            >
              Portfolio Edition · 2026
            </motion.span>

            <button
              type="button"
              onClick={() => setPhase('exit')}
              className="text-xs font-medium text-[#A1A1AA] hover:text-[#F2B705] transition-colors cursor-pointer"
            >
              Skip Intro
            </button>
          </div>

          {/* Center Typographic Name Lockup: Equal-size Denish Kanani */}
          <div className="my-auto flex flex-col items-center text-center">
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-bold tracking-tight text-[#F4F4F5] leading-none"
                style={{ fontSize: 'clamp(2.75rem, 8.5vw, 7rem)' }}
              >
                {name}
              </motion.div>
            </div>

            <div className="overflow-hidden mt-4">
              <motion.div
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="font-sans text-xs md:text-sm font-medium tracking-[0.18em] uppercase text-[#F2B705]"
              >
                BCA Graduate · AI / ML · Data Scientist
              </motion.div>
            </div>
          </div>

          {/* Bottom Sweep Progress & Counter */}
          <div className="w-full max-w-[1280px] mx-auto space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#71717A]">Preparing visual experience</span>
              <span className="font-mono text-[#F4F4F5] tabular-nums">
                {String(counter).padStart(3, '0')}%
              </span>
            </div>
            <div className="h-[2px] w-full bg-[#1C1C22] overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full bg-[#F2B705] origin-left"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
