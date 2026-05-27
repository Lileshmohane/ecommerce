import { useRef, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const overlayRef = useRef<HTMLDivElement>(null);
  const [displayChildren, setDisplayChildren] = useState(children);
  const [, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (location.pathname === (displayChildren as any)?.props?.location?.pathname) {
      return;
    }

    setIsTransitioning(true);

    // Wipe in (black covers screen)
    const overlay = overlayRef.current;
    if (overlay) {
      overlay.style.transition = 'none';
      overlay.style.clipPath = 'polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)';

      requestAnimationFrame(() => {
        overlay.style.transition = 'clip-path 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        overlay.style.clipPath = 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)';
      });
    }

    const timer = setTimeout(() => {
      setDisplayChildren(children);
      window.scrollTo(0, 0);

      // Wipe out (reveals new page)
      if (overlay) {
        overlay.style.transition = 'clip-path 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        overlay.style.clipPath = 'polygon(0 0, 100% 0, 100% 0, 0% 0)';
      }

      setTimeout(() => {
        setIsTransitioning(false);
      }, 500);
    }, 500);

    return () => clearTimeout(timer);
  }, [location.pathname, children]);

  // Set initial display children
  useEffect(() => {
    setDisplayChildren(children);
  }, []);

  return (
    <>
      {displayChildren}
      <div
        ref={overlayRef}
        className="page-transition-overlay"
        style={{
          clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)',
        }}
      />
    </>
  );
}
