import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasTouch = 'ontouchstart' in window && navigator.maxTouchPoints > 0;

    if (!finePointer || reducedMotion || hasTouch) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let hovering = false;
    let visible = false;
    let rafId = 0;

    const tick = () => {
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;
      ringX += dx * 0.18;
      ringY += dy * 0.18;

      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${
          hovering ? 1.55 : 1
        })`;
      }

      // Stop RAF loop cleanly once pointer settles to avoid burning frames during transitions
      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ringX = mouseX;
        ringY = mouseY;
        if (outerRef.current) {
          outerRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${
            hovering ? 1.55 : 1
          })`;
        }
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!visible && containerRef.current) {
        visible = true;
        containerRef.current.style.opacity = '1';
      }

      const target = e.target as HTMLElement | null;
      const nextHover = Boolean(
        target?.closest(
          'a, button, input[type="range"], [role="button"], [data-cursor-expand="true"]'
        )
      );

      if (nextHover !== hovering && outerRef.current) {
        hovering = nextHover;
        outerRef.current.style.borderColor = hovering
          ? '#B99B5D'
          : 'rgba(214, 189, 131, 0.75)';
        outerRef.current.style.backgroundColor = hovering
          ? 'rgba(214, 189, 131, 0.15)'
          : 'transparent';
      }

      scheduleTick();
    };

    const handleMouseLeave = () => {
      visible = false;
      if (containerRef.current) {
        containerRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="pointer-events-none fixed inset-0 z-[100] transition-opacity duration-300"
    >
      <div
        ref={outerRef}
        className="fixed top-0 left-0 w-7 h-7 rounded-full border border-[#D6BD83]/75 bg-transparent transition-[border-color,background-color] duration-200"
      />
      <div
        ref={innerRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#B99B5D]"
      />
    </div>
  );
};
