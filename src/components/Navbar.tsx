import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Team', path: '/team' },
  { label: 'Fixtures', path: '/fixtures' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Academy', path: '/academy' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-between px-6 md:px-[80px] transition-all duration-500 ${
          scrolled
            ? 'bg-black/80 backdrop-blur-[12px]'
            : 'bg-transparent'
        }`}
      >
        <Link to="/" className="flex items-center gap-3">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="24" cy="24" r="22" stroke="#FFED00" strokeWidth="2" />
            <path d="M24 8L28 20H40L30 28L34 40L24 32L14 40L18 28L8 20H20L24 8Z" fill="#FFED00" />
            <text x="24" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="6" fontFamily="Inter" fontWeight="700">MFC</text>
          </svg>
          <span className="font-serif font-bold text-white text-lg hidden md:block">Majesty FC</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-sans font-medium text-sm uppercase tracking-[0.5px] transition-colors duration-200 ${
                location.pathname === link.path ? 'text-brand-yellow' : 'text-white hover:text-brand-yellow'
              }`}
            >
              {link.label}
              {location.pathname === link.path && (
                <span className="block h-[2px] bg-brand-yellow mt-1" />
              )}
            </Link>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden flex flex-col gap-[6px] p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-[2px] bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[8px]' : ''}`} />
          <span className={`w-6 h-[2px] bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`w-6 h-[2px] bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[8px]' : ''}`} />
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-8 transition-all duration-500 ${
          menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        {navLinks.map((link, i) => (
          <Link
            key={link.path}
            to={link.path}
            className="font-serif font-bold text-4xl text-white hover:text-brand-yellow transition-colors duration-200"
            style={{ transitionDelay: menuOpen ? `${i * 50}ms` : '0ms' }}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </>
  );
}
