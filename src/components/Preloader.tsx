import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const duration = 950;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      const next = Math.round(eased * 100);
      setProgress(next);

      if (ratio < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 480);
        }, 140);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#07080a] p-6 md:p-12"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.65, ease: [0.77, 0, 0.175, 1] },
          }}
        >
          <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-widest text-[#989ca6] uppercase">
            <span>SEBIN JOSEPH // PORTFOLIO</span>
            <span className="flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 animate-pulse rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              SYSTEM_BOOT
            </span>
          </div>

          <div className="my-auto flex flex-col gap-4">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono-tech text-xs tracking-[0.22em] uppercase"
                style={{ color: 'var(--accent)' }}
              >
                Full-Stack · Mobile · Multi-Agent AI
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl font-extrabold tracking-tight text-[#f3f3ee] sm:text-6xl md:text-7xl"
              >
                CRAFTING SYSTEMS
                <span
                  className="font-serif-editorial font-normal italic"
                  style={{ color: 'var(--accent)' }}
                >
                  {' '}
                  that verify.
                </span>
              </motion.h1>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="h-[2px] w-full overflow-hidden bg-white/10">
              <motion.div
                className="h-full"
                style={{ width: `${progress}%`, backgroundColor: 'var(--accent)' }}
              />
            </div>
            <div className="flex items-center justify-between font-mono-tech text-xs text-[#989ca6]">
              <span>PALAI, KERALA · B.TECH CSE SEM 8</span>
              <span className="text-2xl font-semibold tracking-tighter text-[#f3f3ee] tabular-nums md:text-4xl">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
