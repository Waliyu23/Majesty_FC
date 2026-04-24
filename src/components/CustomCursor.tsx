import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(40);
  const [label, setLabel] = useState<string | null>(null);
  const position = useRef({ x: 0, y: 0 });
  const targetPosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      targetPosition.current.x = e.clientX;
      targetPosition.current.y = e.clientY;
    };
    window.addEventListener('mousemove', onMouseMove);

    let rafId: number;
    const animate = () => {
      position.current.x += (targetPosition.current.x - position.current.x) * 0.15;
      position.current.y += (targetPosition.current.y - position.current.y) * 0.15;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${position.current.x - size / 2}px, ${position.current.y - size / 2}px)`;
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [size]);

  useEffect(() => {
    const onEnterLink = () => {
      setSize(20);
      if (cursorDotRef.current) {
        cursorDotRef.current.style.backgroundColor = 'rgba(255, 237, 0, 0.3)';
      }
    };
    const onLeaveLink = () => {
      setSize(40);
      if (cursorDotRef.current) {
        cursorDotRef.current.style.backgroundColor = 'transparent';
      }
    };

    const links = document.querySelectorAll('a, button, [role="button"]');
    links.forEach((el) => {
      el.addEventListener('mouseenter', onEnterLink);
      el.addEventListener('mouseleave', onLeaveLink);
    });

    return () => {
      links.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterLink);
        el.removeEventListener('mouseleave', onLeaveLink);
      });
    };
  });

  useEffect(() => {
    const onEnterCard = (e: Event) => {
      const target = e.target as HTMLElement;
      setSize(60);
      setLabel(target.dataset.cursorLabel || 'View');
    };
    const onLeaveCard = () => {
      setSize(40);
      setLabel(null);
    };

    const cards = document.querySelectorAll('img, .card, .gallery-item');
    cards.forEach((el) => {
      el.addEventListener('mouseenter', onEnterCard);
      el.addEventListener('mouseleave', onLeaveCard);
    });

    return () => {
      cards.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterCard);
        el.removeEventListener('mouseleave', onLeaveCard);
      });
    };
  });

  // Check for touch device
  if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
      style={{ width: size, height: size }}
    >
      <div
        ref={cursorDotRef}
        className="w-full h-full rounded-full border-2 border-white flex items-center justify-center transition-all duration-300"
        style={{ backgroundColor: 'transparent' }}
      >
        {label && (
          <span className="text-[10px] font-semibold uppercase tracking-widest text-white animate-spin-slow">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
