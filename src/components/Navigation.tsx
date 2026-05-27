import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '@/store/cartStore';
import { ShoppingBag, Menu, X } from 'lucide-react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { toggleCart, totalItems } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === '/';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled ? 'liquid-glass' : 'bg-transparent'
        }`}
      >
        <div className="w-full px-6 lg:px-12 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="font-display text-2xl font-bold tracking-tight text-white hover:text-[#00ee5a] transition-colors"
          >
            NOCTIS
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                isHome ? 'text-[#00ee5a]' : 'text-[#cecece] hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link
              to="/shop"
              className={`text-sm font-medium transition-colors ${
                !isHome ? 'text-[#00ee5a]' : 'text-[#cecece] hover:text-white'
              }`}
            >
              Shop
            </Link>
            <a
              href={isHome ? '#collection' : '/shop'}
              className="text-sm font-medium text-[#cecece] hover:text-white transition-colors"
            >
              Collection
            </a>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleCart}
              className="relative p-2 text-white hover:text-[#00ee5a] transition-colors"
              aria-label="Cart"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#00ee5a] text-black text-[10px] font-bold flex items-center justify-center font-mono-accent">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-white"
              aria-label="Menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 flex flex-col items-center justify-center gap-8 md:hidden">
          <Link
            to="/"
            className="font-display text-4xl font-bold text-white hover:text-[#00ee5a] transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/shop"
            className="font-display text-4xl font-bold text-white hover:text-[#00ee5a] transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Shop
          </Link>
          <button
            onClick={() => {
              setMenuOpen(false);
              toggleCart();
            }}
            className="font-display text-4xl font-bold text-white hover:text-[#00ee5a] transition-colors"
          >
            Cart ({totalItems})
          </button>
        </div>
      )}
    </>
  );
}
