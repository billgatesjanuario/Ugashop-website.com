import { type ReactNode, useEffect, useRef, useState } from 'react';

type RevealVariant = 'text' | 'image' | 'left' | 'right' | 'fade';

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  /** Keep visible once revealed (default false so transitions replay scrolling both down and up). */
  once?: boolean;
}

export default function ScrollReveal({
  children,
  variant = 'text',
  delay = 0,
  className = '',
  once = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) {
            observer.unobserve(node);
          }
        } else if (!once) {
          setVisible(false);
        }
      },
      {
        threshold: 0.12,
        rootMargin: '-4% 0px -4% 0px',
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  return (
    <div
      ref={ref}
      data-reveal={variant}
      data-visible={visible ? 'true' : 'false'}
      style={{ transitionDelay: visible && delay > 0 ? `${delay}ms` : '0ms' }}
      className={`scroll-reveal ${className}`}
    >
      {children}
    </div>
  );
}
