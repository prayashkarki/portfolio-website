import { useEffect, useRef, useState } from 'react';

const pendingReveals = new Map();
let revealObserver;

function observeReveal(element, onReveal) {
  if (!('IntersectionObserver' in window)) {
    onReveal();
    return () => {};
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const callback = pendingReveals.get(entry.target);
        pendingReveals.delete(entry.target);
        revealObserver.unobserve(entry.target);
        callback?.();
      });
      if (pendingReveals.size === 0) {
        revealObserver.disconnect();
        revealObserver = undefined;
      }
    }, { threshold: 0.15, rootMargin: '0px 0px 120px 0px' });
  }

  pendingReveals.set(element, onReveal);
  revealObserver.observe(element);
  return () => {
    pendingReveals.delete(element);
    revealObserver?.unobserve(element);
    if (pendingReveals.size === 0) {
      revealObserver?.disconnect();
      revealObserver = undefined;
    }
  };
}

export default function RevealOnScroll({
  as: Element = 'div',
  className = '',
  delay = 0,
  style,
  children,
  ...props
}) {
  const elementRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;
    return observeReveal(element, () => setVisible(true));
  }, []);

  return (
    <Element
      {...props}
      ref={elementRef}
      className={`${className} reveal${visible ? ' reveal-visible' : ''}`.trim()}
      style={{ ...style, '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </Element>
  );
}
