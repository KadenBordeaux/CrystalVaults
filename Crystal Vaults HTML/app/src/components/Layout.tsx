import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, MessageCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/utils';

export function Layout({ children }: { children: React.ReactNode }) {
  const { totalItems } = useCart();
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/reviews', label: 'Reviews' },
    { to: '/about', label: 'About' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e0e0e0]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-[#111111] border-b border-[#222222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="text-2xl font-bold text-[#00d4ff]">
              Crystal Vaults
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    'text-sm font-medium transition-colors hover:text-[#00d4ff]',
                    location.pathname === link.to
                      ? 'text-[#00d4ff]'
                      : 'text-[#e0e0e0]'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Side */}
            <div className="flex items-center gap-4">
              <Link
                to="/cart"
                className="flex items-center gap-2 text-[#e0e0e0] hover:text-[#00d4ff] transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="hidden sm:inline">Cart</span>
                {totalItems > 0 && (
                  <span className="bg-[#ff006e] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {totalItems}
                  </span>
                )}
              </Link>
              <a
                href="https://discord.gg/YwVzupH9qv"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#5865f2] hover:bg-[#4752c4] text-white px-4 py-2 rounded-md font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Discord</span>
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden border-t border-[#222222] overflow-x-auto">
          <div className="flex items-center gap-6 px-4 py-3">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  'text-sm font-medium whitespace-nowrap transition-colors hover:text-[#00d4ff]',
                  location.pathname === link.to
                    ? 'text-[#00d4ff]'
                    : 'text-[#e0e0e0]'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] border-t border-[#222222] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#7a7a7a] text-sm mb-4">
            &copy; 2026 Crystal Vaults. All rights reserved.
          </p>
          <div className="flex items-center justify-center gap-6">
            <Link
              to="/about"
              className="text-[#00d4ff] hover:underline text-sm"
            >
              About
            </Link>
            <a
              href="https://discord.gg/YwVzupH9qv"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00d4ff] hover:underline text-sm"
            >
              Discord
            </a>
            <Link to="/shop" className="text-[#00d4ff] hover:underline text-sm">
              Shop
            </Link>
            <Link to="/cart" className="text-[#00d4ff] hover:underline text-sm">
              Cart
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
