import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export const AmbientSpotlight: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const springX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  const auraX = useSpring(mouseX, { stiffness: 90, damping: 30, mass: 0.8 });
  const auraY = useSpring(mouseY, { stiffness: 90, damping: 30, mass: 0.8 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!finePointer || reducedMotion) return;
    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, input, textarea, [role="tab"], article')
      );
      setHoveringInteractive(isInteractive);
    };

    const handleLeave = () => {
      mouseX.set(-400);
      mouseY.set(-400);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      {/* Ambient soft warm radial aura following cursor smoothly */}
      <motion.div
        aria-hidden="true"
        style={{
          x: auraX,
          y: auraY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="fixed top-0 left-0 w-[520px] h-[520px] rounded-full pointer-events-none z-0 opacity-[0.07] will-change-transform"
      >
        <div className="w-full h-full rounded-full bg-[radial-gradient(circle,rgba(242,183,5,0.85)_0%,rgba(242,183,5,0)_68%)]" />
      </motion.div>

      {/* Subtle architectural pointer ring */}
      <motion.div
        aria-hidden="true"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: hoveringInteractive ? 1.65 : 1,
          opacity: hoveringInteractive ? 0.85 : 0.45,
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-7 h-7 rounded-full border border-[#F2B705]/70 pointer-events-none z-[60] will-change-transform"
      />
    </>
  );
};
