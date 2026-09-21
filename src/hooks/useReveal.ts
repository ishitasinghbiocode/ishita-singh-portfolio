import { useEffect, useRef, useState } from 'react';

/**
 * Scroll reveal hook using IntersectionObserver.
 * Add the returned ref to an element with a `reveal` class.
 * When it enters the viewport, `reveal-in` is added to trigger the CSS transition.
 *
 * @param options - IntersectionObserver options + stagger delay in ms
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options?: IntersectionObserverInit & { delay?: number; once?: boolean }
) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const { delay = 0, once = true, ...observerOptions } = options ?? {};

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (delay > 0) {
              setTimeout(() => {
                el.classList.add('reveal-in');
                setVisible(true);
              }, delay);
            } else {
              el.classList.add('reveal-in');
              setVisible(true);
            }
            if (once) observer.unobserve(el);
          } else if (!once) {
            el.classList.remove('reveal-in');
            setVisible(false);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px', ...observerOptions }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);

  return { ref, visible };
}

/**
 * Stagger child elements by adding `reveal-in` to each child with
 * an increasing delay. Use on a container — each direct child with
 * class `reveal` (or variants) will animate in sequence.
 */
export function useStaggerReveal<T extends HTMLElement = HTMLDivElement>(
  staggerMs: number = 120,
  options?: IntersectionObserverInit
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const children = Array.from(el.children) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            children.forEach((child, i) => {
              setTimeout(() => child.classList.add('reveal-in'), i * staggerMs);
            });
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px', ...options }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [staggerMs, options]);

  return ref;
}
