import { useRef, useState, type ReactNode, type MouseEvent } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Adds a subtle cursor-following magnetic pull around primary CTAs on desktop pointers.
 */
export function MagneticWrap({
  children,
  className = '',
  strength = 0.24,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        window.matchMedia('(pointer: coarse)').matches)
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);

    setOffset({
      x: Math.max(-10, Math.min(10, dx * strength)),
      y: Math.max(-8, Math.min(8, dy * strength)),
      active: true,
    });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0, active: false });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition: offset.active
          ? 'transform 90ms ease-out'
          : 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`inline-flex ${className}`}
    >
      {children}
    </div>
  );
}
