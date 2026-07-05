import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Container from '../common/Container';
import ThemeToggle from "../ui/ThemeToggle";
export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled ? 'bg-[var(--surface)] shadow-md border-b border-[var(--border)]' : 'bg-transparent'
      }`}
    >
      <Container>
        <div className="flex items-center justify-between h-16">
          
          <div className="flex-shrink-0">
            <Link to="/" className="text-xl font-bold text-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] rounded">
              AGRIMAX
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex space-x-6">
              {navItems.map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--primary)] rounded px-2 py-1 ${
                        isActive 
                          ? 'text-[var(--primary)] font-semibold' 
                          : isScrolled ? 'text-[var(--text-light)] hover:text-[var(--primary)]' : 'text-[var(--text)] hover:text-[var(--primary)]'
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="flex items-center space-x-4 border-l border-[var(--border)] pl-4">
              <button type="button" aria-label="Language switcher" disabled>
                EN
              </button>

              <ThemeToggle />

              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-[var(--text-white)] bg-[var(--primary)] hover:bg-[var(--primary-dark)] rounded-md shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--primary)]"
              >
                Get Started
              </Link>
            </div>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <button 
              type="button" 
              className="text-xs font-medium text-[var(--text-light)] border border-[var(--border)] rounded px-1.5 py-0.5"
              onClick={() => alert('Language switcher placeholder clicked.')}
            >
              EN
            </button>
            
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-[var(--text-light)] hover:text-[var(--primary)] hover:bg-[var(--surface-hover)] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--primary)]"
              aria-controls="mobile-menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                // 2. تصحيح رابط xmlns هنا
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                // 3. تصحيح رابط xmlns هنا
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

        </div>
      </Container>

      <div className={`md:hidden ${isMobileMenuOpen ? 'block' : 'hidden'}`} id="mobile-menu">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-[var(--surface)] border-b border-[var(--border)] shadow-lg">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive 
                    ? 'bg-[var(--background)] text-[var(--primary)] font-semibold' 
                    : 'text-[var(--text-light)] hover:bg-[var(--background)] hover:text-[var(--primary)]'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
          <div className="flex items-center gap-3 border-l border-[var(--border)] pl-4">
          <div className="pt-4 pb-2 border-t border-[var(--border)] px-3">
              <ThemeToggle />
          </div>
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center px-4 py-2 text-base font-medium text-[var(--text-white)] bg-[var(--primary)] hover:bg-[var(--primary-dark)] rounded-md shadow-sm transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}