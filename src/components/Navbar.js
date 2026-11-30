import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PiList, PiX } from 'react-icons/pi';
import './Navbar.scss';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  const navItems = [
    { to: '/', label: 'Головна' },
    { to: '/massages', label: 'Тренажери' },
    { to: '/yoni-massage', label: 'Йоні Масаж' },
    { to: '/courses', label: 'Курси' },
  ];

  return (
    <header className="lm-header">
      <nav className="lm-navbar lm-shell" aria-label="Головна навігація">
        <Link to="/" className="lm-brand">
          <img
            src="/logo-opt.png"
            alt="LaMirage Studio"
            width={38}
            height={38}
            decoding="async"
          />
          <span>LaMirage</span>
        </Link>

        <ul className="lm-nav-list">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className={`lm-nav-link ${pathname === item.to ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/contact"
              className={`lm-nav-cta ${pathname === '/contact' ? 'active' : ''}`}
            >
              Контакти
            </Link>
          </li>
        </ul>

        <button
          type="button"
          className="lm-menu-toggle"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-label="Меню навігації"
        >
          {isMenuOpen ? <PiX size={22} /> : <PiList size={22} />}
        </button>
      </nav>

      {isMenuOpen && (
        <div className="lm-mobile-menu">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`lm-mobile-link ${pathname === item.to ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="lm-mobile-cta"
            onClick={() => setIsMenuOpen(false)}
          >
            Контакти
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
