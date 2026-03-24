import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { ShoppingCart, Menu, X, UtensilsCrossed } from "lucide-react";
import { useCart } from "../context/CartContext";

const navLinks = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/commander", label: "Commander" },
  { to: "/reservation", label: "Réservation" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();

  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navBg =
    isHome && !scrolled
      ? "bg-transparent"
      : "bg-[#1a0a00]/95 backdrop-blur-md shadow-lg";

  const textColor = isHome && !scrolled ? "text-white" : "text-white";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-[#c8922a] flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5 text-white" />
            </div>
            <div>
              <span
                className={`block text-xl ${textColor}`}
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
              >
                Ubuntu Fusion
              </span>
              <span className="block text-xs text-[#c8922a] tracking-widest uppercase">
                Restaurant
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm tracking-wide transition-colors duration-200 ${
                  location.pathname === link.to
                    ? "text-[#c8922a] border-b border-[#c8922a] pb-0.5"
                    : `${textColor} hover:text-[#c8922a]`
                }`}
                style={{ fontWeight: 500 }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Cart + Mobile menu button */}
          <div className="flex items-center gap-4">
            <Link
              to="/commander"
              className="relative p-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <ShoppingCart className={`w-6 h-6 ${textColor}`} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#c8922a] text-white text-xs rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              className={`md:hidden p-2 rounded-full hover:bg-white/10 transition-colors ${textColor}`}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-[#1a0a00] border-t border-[#c8922a]/30">
          <div className="px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={`text-base py-2 border-b border-white/10 transition-colors ${
                  location.pathname === link.to
                    ? "text-[#c8922a]"
                    : "text-white hover:text-[#c8922a]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
