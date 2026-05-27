import { Link } from 'react-router-dom';
import OrbitingPrisms from '@/components/OrbitingPrisms';

export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Three.js Background */}
      <OrbitingPrisms />

      {/* Content Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
        <span
          className="font-semibold text-xs tracking-[0.1em] mb-6"
          style={{ color: '#00ee5a', fontFamily: 'Manrope, sans-serif' }}
        >
          SS26 COLLECTION
        </span>

        <h1
          className="font-display font-bold uppercase text-white leading-none mb-6"
          style={{
            fontSize: 'clamp(60px, 12vw, 180px)',
            letterSpacing: '-0.02em',
            textWrap: 'balance',
          }}
        >
          ENGINEERED
          <br />
          FOR THE NIGHT
        </h1>

        <p
          className="text-[#cecece] mb-10 max-w-[500px] mx-auto"
          style={{ fontFamily: 'Manrope, sans-serif', fontSize: '18px', lineHeight: '1.6' }}
        >
          Technical apparel designed for movement. Nocturnal aesthetics, uncompromising performance.
        </p>

        <Link
          to="/shop"
          className="inline-flex items-center justify-center px-10 py-4 rounded-full font-semibold text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105"
          style={{
            backgroundColor: '#00ee5a',
            color: '#000000',
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLElement).style.backgroundColor = '#00ff88';
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLElement).style.backgroundColor = '#00ee5a';
          }}
        >
          Shop Now
        </Link>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 w-full h-40 pointer-events-none z-10"
        style={{
          background: 'linear-gradient(to bottom, transparent, #000000)',
        }}
      />
    </section>
  );
}
