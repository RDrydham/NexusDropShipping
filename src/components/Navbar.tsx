import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Heart, User, Sun, Moon, Menu, X, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { theme, toggleTheme, cartCount, setShowSearch, setShowCart, setShowAuth, user, wishlist } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/deals', label: 'Deals' },
    { to: '/about', label: 'About' },
  ];

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="navbar-inner container">
        <Link to="/" className="nav-logo">
          <Sparkles size={22} />
          <span>NEXUS</span>
        </Link>

        <div className={`nav-links ${mobileOpen ? 'open' : ''}`}>
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={`nav-link ${location.pathname === l.to ? 'active' : ''}`}
            >
              {l.label}
            </Link>
          ))}
          <div className="nav-mobile-actions">
            <button onClick={() => { setShowAuth(true); setMobileOpen(false); }}>
              {user ? user.name : 'Sign In'}
            </button>
          </div>
        </div>

        <div className="nav-actions">
          <button className="nav-icon-btn" onClick={() => setShowSearch(true)} aria-label="Search">
            <Search size={19} />
          </button>
          <button className="nav-icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <Link to="/wishlist" className="nav-icon-btn" aria-label="Wishlist">
            <Heart size={19} />
            {wishlist.length > 0 && <span className="nav-badge">{wishlist.length}</span>}
          </Link>
          <button className="nav-icon-btn" onClick={() => setShowCart(true)} aria-label="Cart">
            <ShoppingBag size={19} />
            {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
          </button>
          <button className="nav-icon-btn" onClick={() => setShowAuth(true)} aria-label="Account">
            <User size={19} />
          </button>
          <button className="nav-mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
