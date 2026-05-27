import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const phrases = [
  { text: 'STEALTH TECH', fromLeft: true },
  { text: 'NOCTURNAL', fromLeft: false },
  { text: 'BUILT FOR SPEED', fromLeft: true },
  { text: 'LIMITLESS', fromLeft: false },
  { text: 'ENTER THE VOID', fromLeft: true },
];

export default function KineticTypography() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    if (!wrapperRef.current || !viewportRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          pin: viewportRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5,
        },
      });

      textRefs.current.forEach((text, index) => {
        if (!text) return;
        const isEven = index % 2 === 0;

        // Fly in from side
        tl.fromTo(
          text,
          {
            x: isEven ? '-120%' : '120%',
            skewX: isEven ? 10 : -10,
            opacity: 0,
            scale: 1.5,
          },
          {
            x: '0%',
            skewX: 0,
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: 'power2.out',
          },
          index * 1.0
        );

        // Exit (get squashed)
        if (index < textRefs.current.length - 1) {
          tl.to(
            text,
            {
              scaleY: 0,
              scaleX: 1.5,
              opacity: 0,
              duration: 0.5,
              ease: 'power2.in',
            },
            index * 1.0 + 0.8
          );
        }
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef} className="relative" style={{ height: '500vh' }}>
      <div
        ref={viewportRef}
        className="min-h-screen w-full flex items-center justify-center overflow-hidden"
        style={{ background: '#000000' }}
      >
        {phrases.map((phrase, index) => (
          <div
            key={phrase.text}
            ref={(el) => { textRefs.current[index] = el; }}
            className="kinetic-text"
            style={{
              opacity: index === 0 ? 1 : 0,
              zIndex: 10 + index,
            }}
          >
            {phrase.text}
          </div>
        ))}

        {/* Subtle gradient overlay at bottom */}
        <div
          className="absolute bottom-0 left-0 w-full h-32 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, transparent, #000000)',
            zIndex: 20,
          }}
        />
      </div>
    </div>
  );
}
