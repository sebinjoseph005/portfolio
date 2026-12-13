import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useTheme } from '../context/themeConfig';

export function CustomCursor() {
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
  );
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const { theme } = useTheme();

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 450, damping: 32, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 450, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('has-custom-cursor');

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const labelEl = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactiveEl = target?.closest('a, button, [role="button"], input, textarea');

      if (labelEl) {
        setCursorLabel(labelEl.getAttribute('data-cursor'));
      } else if (interactiveEl) {
        setCursorLabel('');
      } else {
        setCursorLabel(null);
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled) return null;

  const hasText = Boolean(cursorLabel && cursorLabel.length > 0);
  const isHover = cursorLabel !== null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] flex items-center justify-center rounded-full mix-blend-difference"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: hasText ? 90 : isHover ? 44 : 26,
          height: hasText ? 34 : isHover ? 44 : 26,
          scale: isPressed ? 0.85 : 1,
          backgroundColor: hasText
            ? theme.accent
            : isHover
              ? `rgba(${theme.accentRgb}, 0.16)`
              : 'rgba(243, 243, 238, 0)',
          border: hasText ? `1px solid ${theme.accent}` : '1.5px solid rgba(243, 243, 238, 0.7)',
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      >
        {hasText && (
          <span className="font-mono-tech text-[10px] font-semibold tracking-widest text-[#07080a] uppercase">
            {cursorLabel}
          </span>
        )}
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-1.5 w-1.5 rounded-full"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          backgroundColor: theme.accent,
        }}
        animate={{
          opacity: visible && !hasText ? 1 : 0,
          scale: isPressed ? 1.8 : 1,
        }}
        transition={{ duration: 0.12 }}
      />
    </>
  );
}
