import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import CustomCursor from './CustomCursor';
import Magnetic from './Magnetic';
import './Layout.css';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Foundation' },
  { id: 'research', label: 'Research' },
  { id: 'skills', label: 'Capability' },
  { id: 'projects', label: 'Ventures' },
  { id: 'contact', label: 'Contact' },
];

const Layout = ({ children }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (e, id) => {
    if (e) e.preventDefault();
    setMobileOpen(false);
    if (window.lenisInstance && typeof window.lenisInstance.scrollTo === 'function') {
      window.lenisInstance.scrollTo(`#${id}`, { duration: 1.5 });
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const scrollToTop = (e) => {
    if (e) e.preventDefault();
    setMobileOpen(false);
    if (window.lenisInstance && typeof window.lenisInstance.scrollTo === 'function') {
      window.lenisInstance.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="layout-wrapper">
      <div className="noise-overlay" />
      <CustomCursor />

      <header className={`top-nav ${scrolled ? 'scrolled' : ''}`}>
        <a href="#hero" className="nav-brand" onClick={scrollToTop}>
          Showmick<span className="serif">.</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <Magnetic key={item.id}>
              <a href={`#${item.id}`} onClick={(e) => scrollTo(e, item.id)}>
                {item.label}
              </a>
            </Magnetic>
          ))}
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="mobile-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="mobile-drawer-link"
                onClick={(e) => scrollTo(e, item.id)}
              >
                <span className="mobile-drawer-idx">0{idx + 1}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <main>{children}</main>
    </div>
  );
};

export default Layout;
