// Navbar — sticky, transparent → solid on scroll, with language switcher and mobile menu
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // Add background once user scrolls past 60px
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu whenever the route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'mk' : 'en');
  };

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
  ];

  const linkClass = (to: string) =>
    `font-heading text-sm font-medium uppercase tracking-widest transition-colors duration-200 ${
      location.pathname === to
        ? 'text-gym-red'
        : 'text-gray-300 hover:text-white'
    }`;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-gym-dark/95 backdrop-blur-md border-b border-gym-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <span className="font-heading text-xl md:text-2xl font-bold uppercase tracking-wider">
            <span className="text-gym-red">Exodus</span>
            <span className="text-white"> Gym</span>
          </span>
        </Link>

        {/* Desktop navigation links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className={linkClass(link.to)}>
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop right-side controls */}
        <div className="hidden md:flex items-center gap-4">
          {/* Language toggle */}
          <button
            onClick={toggleLang}
            aria-label="Switch language"
            className="font-heading text-xs font-semibold uppercase tracking-widest text-gray-400 hover:text-white border border-gym-border hover:border-white/50 px-3 py-1.5 transition-all duration-200"
          >
            {i18n.language === 'en' ? 'MK' : 'EN'}
          </button>

          {/* CTA */}
          <Link to="/contact" className="btn-primary text-sm py-2.5">
            {t('nav.joinNow')}
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={toggleLang}
            aria-label="Switch language"
            className="font-heading text-xs font-semibold uppercase text-gray-400 border border-gym-border px-2 py-1"
          >
            {i18n.language === 'en' ? 'MK' : 'EN'}
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="text-white p-1"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-gym-dark/98 backdrop-blur-md border-t border-gym-border"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to} className={linkClass(link.to)}>
                  {link.label}
                </Link>
              ))}
              <Link to="/contact" className="btn-primary text-sm w-fit mt-1">
                {t('nav.joinNow')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
