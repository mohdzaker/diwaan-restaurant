import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../data/mockData';

interface NavLink {
  label: string;
  href: string;
  isRoute?: boolean;
}

const navLinks: NavLink[] = [
  { label: 'Home', href: '/' , isRoute: true },
  { label: 'Menu', href: '/#menu' },
  { label: 'About', href: '/#about' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const handleAnchorClick = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith('/#')) {
      const id = href.replace('/#', '');
      if (location.pathname !== '/') {
        window.location.href = href;
        return;
      }
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass-nav shadow-2xl shadow-black/50' : 'bg-transparent'
        }`}
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              to="/"
              className="flex flex-col leading-none group"
              aria-label={siteConfig.name}
            >
              <span className="text-xl md:text-2xl font-headline font-bold gold-gradient-text tracking-tight">
                {siteConfig.shortName}
              </span>
              <span className="text-[10px] text-on-surface-variant tracking-widest uppercase font-label opacity-70">
                Mandi in Newcastle
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = link.isRoute
                  ? location.pathname === link.href
                  : false;
                return link.isRoute ? (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                      isActive
                        ? 'text-primary border-b border-primary pb-0.5'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <button
                    key={link.label}
                    onClick={() => handleAnchorClick(link.href)}
                    className="text-sm font-medium tracking-wide text-on-surface-variant hover:text-on-surface transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="hidden md:inline-flex items-center gap-2 gold-gradient text-on-primary text-sm font-semibold px-5 py-2.5 rounded-lg hover:opacity-90 hover:scale-95 active:scale-90 transition-all duration-200"
                id="navbar-book-table"
              >
                Book a Table
              </a>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
              >
                <span className="material-symbols-outlined text-2xl">
                  {mobileOpen ? 'close' : 'menu'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="glass-nav border-t border-outline-variant/20 px-4 py-4 space-y-1">
            {navLinks.map((link) =>
              link.isRoute ? (
                <Link
                  key={link.label}
                  to={link.href}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
                >
                  {link.label}
                </Link>
              ) : (
                <button
                  key={link.label}
                  onClick={() => handleAnchorClick(link.href)}
                  className="w-full text-left flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
                >
                  {link.label}
                </button>
              )
            )}
            <div className="pt-3 border-t border-outline-variant/20 mt-2">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center justify-center gap-2 gold-gradient text-on-primary font-semibold px-5 py-3 rounded-lg w-full"
              >
                Book a Table
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
