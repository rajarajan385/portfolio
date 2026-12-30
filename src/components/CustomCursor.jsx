import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { damping: 28, stiffness: 280, mass: 0.4 });
  const ringY = useSpring(mouseY, { damping: 28, stiffness: 280, mass: 0.4 });

  useEffect(() => {
    const canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || prefersReduced) return undefined;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    const handleOver = (e) => {
      const interactive = e.target.closest('a, button, [role="button"], input, textarea, [data-cursor="hover"]');
      setHovered(Boolean(interactive));
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('mouseover', handleOver, { passive: true });

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('mouseover', handleOver);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled) return null;

  return (
    <>
      {/* Ambient crimson glow aura */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[90] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e11d48]/10 blur-3xl transition-opacity duration-300"
        style={{
          x: ringX,
          y: ringY,
          opacity: visible ? 1 : 0,
        }}
      />

      {/* Outer magnetic halo */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[95] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ff2a4b]/60 transition-[background-color,border-color] duration-200"
        animate={{
          width: hovered ? 52 : 30,
          height: hovered ? 52 : 30,
          scale: pressed ? 0.85 : 1,
          backgroundColor: hovered ? 'rgba(225, 29, 72, 0.14)' : 'rgba(225, 29, 72, 0)',
          borderColor: hovered ? 'rgba(255, 77, 109, 0.9)' : 'rgba(255, 42, 75, 0.45)',
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.18 }}
        style={{
          x: ringX,
          y: ringY,
        }}
      />

      {/* Crisp center dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[96] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff2a4b] shadow-[0_0_12px_rgba(255,42,75,0.9)]"
        animate={{
          scale: hovered ? 0.6 : pressed ? 1.4 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.12 }}
        style={{
          x: mouseX,
          y: mouseY,
        }}
      />
    </>
  );
}
