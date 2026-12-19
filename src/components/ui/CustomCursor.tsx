import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * Subtle desktop-only custom cursor enhancer.
 * - Automatically disabled on touch / coarse-pointer devices.
 * - Automatically disabled under prefers-reduced-motion.
 * - Strictly pointer-events-none; the site never depends on it.
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<'default' | 'interactive' | 'label'>('default');
  const [label, setLabel] = useState('');

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 460, damping: 38, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 460, damping: 38, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const sync = () => setEnabled(finePointer.matches);
    sync();
    finePointer.addEventListener('change', sync);
    return () => finePointer.removeEventListener('change', sync);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const labelled = target?.closest<HTMLElement>('[data-cursor]');
      if (labelled?.dataset.cursor) {
        setLabel(labelled.dataset.cursor);
        setVariant('label');
        return;
      }

      const interactive = target?.closest('a, button, [role="button"], input, select, textarea');
      if (interactive) {
        setLabel('');
        setVariant('interactive');
      } else {
        setLabel('');
        setVariant('default');
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const size = variant === 'label' ? 68 : variant === 'interactive' ? 40 : 18;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        backgroundColor:
          variant === 'label'
            ? 'rgba(217, 30, 42, 0.92)'
            : variant === 'interactive'
              ? 'rgba(217, 30, 42, 0.14)'
              : 'rgba(246, 243, 241, 0)',
        borderColor:
          variant === 'label'
            ? 'rgba(217, 30, 42, 1)'
            : variant === 'interactive'
              ? 'rgba(217, 30, 42, 0.85)'
              : 'rgba(246, 243, 241, 0.55)',
      }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden lg:flex items-center justify-center rounded-full border mix-blend-difference"
    >
      {variant === 'label' && (
        <span className="font-descriptor text-[0.54rem] font-semibold tracking-[0.16em] text-white">
          {label}
        </span>
      )}
    </motion.div>
  );
}
