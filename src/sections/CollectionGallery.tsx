import { useRef, useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { products } from '@/data/products';
import { useCart } from '@/store/cartStore';
import { ArrowRight } from 'lucide-react';

export default function CollectionGallery() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const velocityRef = useRef(0);
  const lastScrollRef = useRef(0);
  const rafRef = useRef<number>(0);
  const [activeProduct, setActiveProduct] = useState<string | null>(null);
  const [cartPulse, setCartPulse] = useState(false);
  const { addItem, totalPrice, totalItems } = useCart();

  // Velocity-based skew animation
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const update = () => {
      const currentScroll = container.scrollLeft;
      const rawVelocity = currentScroll - lastScrollRef.current;
      velocityRef.current += (rawVelocity - velocityRef.current) * 0.15;
      lastScrollRef.current = currentScroll;

      const cards = container.querySelectorAll<HTMLElement>('.product-card');
      cards.forEach((card) => {
        const skew = Math.max(-8, Math.min(8, velocityRef.current * 0.3));
        const scaleY = 1 - Math.abs(velocityRef.current) * 0.001;
        card.style.transform = `skewX(${skew}deg) scaleY(${Math.max(0.92, scaleY)})`;
      });

      // Decay velocity
      velocityRef.current *= 0.92;

      rafRef.current = requestAnimationFrame(update);
    };

    rafRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const handleAddToCart = useCallback((product: typeof products[0]) => {
    addItem(product, product.sizes[0]);
    setCartPulse(true);
    setTimeout(() => setCartPulse(false), 600);
  }, [addItem]);

  return (
    <section id="collection" className="relative py-20" style={{ background: '#000000' }}>
      {/* Section header */}
      <div className="px-6 lg:px-12 mb-10 flex items-end justify-between">
        <div>
          <span className="font-mono-accent text-[11px] uppercase tracking-[0.05em] text-[#888888] block mb-2">
            12 Pieces — SS26
          </span>
          <h2
            className="font-display font-bold uppercase text-white"
            style={{ fontSize: 'clamp(40px, 8vw, 80px)', letterSpacing: '-0.01em' }}
          >
            The Collection
          </h2>
        </div>
        <Link
          to="/shop"
          className="hidden md:flex items-center gap-2 text-[#00ee5a] text-sm font-medium hover:gap-3 transition-all"
        >
          View All <ArrowRight size={16} />
        </Link>
      </div>

      {/* Horizontal scroll gallery */}
      <div
        ref={scrollContainerRef}
        className="flex gap-5 overflow-x-auto px-6 lg:px-12 pb-8 scrollbar-hide"
        style={{
          scrollBehavior: 'smooth',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="product-card flex-shrink-0 relative group cursor-pointer"
            style={{
              width: 'clamp(280px, 25vw, 380px)',
              transition: 'transform 0.15s ease-out',
              transformOrigin: 'center center',
            }}
            onMouseEnter={() => setActiveProduct(product.id)}
            onMouseLeave={() => setActiveProduct(null)}
          >
            {/* Image container */}
            <div
              className="relative overflow-hidden rounded-xl"
              style={{ aspectRatio: '3/4' }}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Hover overlay */}
              <div
                className="absolute inset-0 flex flex-col justify-end p-5 transition-opacity duration-300"
                style={{
                  background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
                  opacity: activeProduct === product.id ? 1 : 0,
                }}
              >
                <p className="font-mono-accent text-[10px] uppercase tracking-[0.05em] text-[#00ee5a] mb-1">
                  {product.category}
                </p>
                <p className="font-display text-lg font-bold text-white uppercase mb-1">
                  {product.name}
                </p>
                <p className="text-white text-sm font-semibold mb-4">
                  ${product.price}
                </p>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    handleAddToCart(product);
                  }}
                  className="w-full py-2.5 rounded-full bg-[#00ee5a] text-black text-xs font-bold uppercase tracking-wider hover:bg-[#00ff88] transition-colors"
                >
                  Quick Add
                </button>
              </div>

              {/* Price badge (visible when not hovered) */}
              <div
                className="absolute top-4 right-4 px-3 py-1 rounded-full liquid-glass text-white text-xs font-semibold transition-opacity duration-300"
                style={{ opacity: activeProduct === product.id ? 0 : 1 }}
              >
                ${product.price}
              </div>
            </div>

            {/* Card info below image */}
            <div className="mt-3 px-1">
              <p className="font-mono-accent text-[10px] uppercase tracking-[0.05em] text-[#888888]">
                {product.sku}
              </p>
              <p className="text-white text-sm font-medium mt-0.5">{product.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Floating cart summary */}
      <div
        className={`fixed bottom-6 right-6 z-40 liquid-glass rounded-2xl px-5 py-3 flex items-center gap-4 transition-all duration-500 ${
          cartPulse ? 'scale-110' : 'scale-100'
        }`}
      >
        <div>
          <p className="font-mono-accent text-[10px] uppercase tracking-[0.05em] text-[#888888]">
            {totalItems} items
          </p>
          <p className="text-white text-lg font-bold">${totalPrice}</p>
        </div>
        <Link
          to="/shop"
          className="w-10 h-10 rounded-full bg-[#00ee5a] flex items-center justify-center text-black hover:bg-[#00ff88] transition-colors"
        >
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
