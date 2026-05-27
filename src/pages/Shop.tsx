import { useState, useEffect } from 'react';
import { products } from '@/data/products';
import { useCart } from '@/store/cartStore';
import { X, Check } from 'lucide-react';

export default function Shop() {
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const openOverlay = (product: typeof products[0]) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0]);
    setIsVisible(true);
    document.body.style.overflow = 'hidden';
  };

  const closeOverlay = () => {
    setIsVisible(false);
    setTimeout(() => {
      setSelectedProduct(null);
      document.body.style.overflow = '';
    }, 500);
  };

  const handleAddToCart = () => {
    if (selectedProduct && selectedSize) {
      addItem(selectedProduct, selectedSize);
      closeOverlay();
    }
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-20">
      {/* Page Header */}
      <div className="px-6 lg:px-12 mb-12">
        <span className="font-mono-accent text-[11px] uppercase tracking-[0.05em] text-[#888888] block mb-2">
          NOCTIS SS26
        </span>
        <h1
          className="font-display font-bold uppercase text-white"
          style={{ fontSize: 'clamp(40px, 8vw, 100px)', letterSpacing: '-0.01em' }}
        >
          Shop All
        </h1>
      </div>

      {/* Product Grid */}
      <div className="px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group cursor-pointer"
              onClick={() => openOverlay(product)}
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.05}s both`,
              }}
            >
              <div
                className="relative overflow-hidden rounded-xl bg-[#090909]"
                style={{ aspectRatio: '3/4' }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full liquid-glass">
                  <span className="text-white text-xs font-semibold">${product.price}</span>
                </div>
              </div>
              <div className="mt-3">
                <p className="font-mono-accent text-[10px] uppercase tracking-[0.05em] text-[#888888]">
                  {product.category}
                </p>
                <p className="text-white text-sm font-medium mt-0.5 group-hover:text-[#00ee5a] transition-colors">
                  {product.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product Detail Overlay */}
      {selectedProduct && (
        <div
          className={`fixed inset-0 z-[90] flex items-center justify-center transition-all duration-500 ${
            isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/85"
            onClick={closeOverlay}
          />

          {/* Content */}
          <div
            className={`relative z-10 w-full max-w-5xl mx-4 lg:mx-auto grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden transition-all duration-500 ${
              isVisible ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'
            }`}
          >
            {/* Image side */}
            <div className="relative bg-[#090909]" style={{ aspectRatio: '3/4' }}>
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={closeOverlay}
                className="absolute top-4 right-4 w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-white hover:text-[#00ee5a] transition-colors z-10"
              >
                <X size={18} />
              </button>
            </div>

            {/* Details side */}
            <div className="liquid-glass-strong p-6 lg:p-10 flex flex-col">
              <div className="flex-1">
                <p className="font-mono-accent text-[10px] uppercase tracking-[0.05em] text-[#00ee5a] mb-2">
                  {selectedProduct.category} — {selectedProduct.sku}
                </p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold uppercase text-white mb-4">
                  {selectedProduct.name}
                </h2>
                <p className="text-2xl font-bold text-white mb-6">
                  ${selectedProduct.price}
                </p>
                <p className="text-[#cecece] text-sm leading-relaxed mb-8">
                  {selectedProduct.description}
                </p>

                {/* Features */}
                <div className="mb-8">
                  <p className="font-mono-accent text-[10px] uppercase tracking-[0.05em] text-[#888888] mb-3">
                    Technical Specs
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-3 py-1.5 rounded-full bg-white/5 text-[#cecece] text-xs flex items-center gap-1.5"
                      >
                        <Check size={12} className="text-[#00ee5a]" />
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Size selector */}
                <div className="mb-8">
                  <p className="font-mono-accent text-[10px] uppercase tracking-[0.05em] text-[#888888] mb-3">
                    Select Size
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[48px] h-10 px-3 rounded-lg text-sm font-medium transition-all ${
                          selectedSize === size
                            ? 'bg-[#00ee5a] text-black'
                            : 'bg-white/5 text-[#cecece] hover:bg-white/10'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Add to cart */}
              <button
                onClick={handleAddToCart}
                className="w-full py-4 rounded-full bg-[#00ee5a] text-black font-bold text-sm uppercase tracking-wider hover:bg-[#00ff88] transition-all duration-300 hover:scale-[1.02]"
              >
                Add to Cart — ${selectedProduct.price}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
