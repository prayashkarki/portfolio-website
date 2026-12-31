import { useEffect, useRef, useState } from 'react';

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

    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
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
