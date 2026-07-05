import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../common/Container';
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--background)] border-t border-[var(--border)] text-[var(--text-light)]">
      <Container>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          
          <div>
            <h3 className="text-sm font-semibold text-[var(--text)] uppercase tracking-wider mb-4">
              Company
            </h3>
            <p className="text-sm text-[var(--text-light)] mb-4 leading-relaxed">
              Delivering high-performance digital architecture and innovative backend solutions with seamless scalability.
            </p>
            <nav aria-label="Company Links">
              <ul className="space-y-2">
                <li>
                  <Link to="/about" className="text-sm hover:text-[var(--primary)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--primary)] rounded">
                    About Us
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[var(--text)] uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <nav aria-label="Quick Links">
              <ul className="space-y-2">
                <li>
                  <Link to="/" className="text-sm hover:text-[var(--primary)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--primary)] rounded">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-sm hover:text-[var(--primary)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--primary)] rounded">
                    Contact Sales
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[var(--text)] uppercase tracking-wider mb-4">
              Products
            </h3>
            <nav aria-label="Products Links">
              <ul className="space-y-2">
                <li>
                  <Link to="/products" className="text-sm hover:text-[var(--primary)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--primary)] rounded">
                    Our Suite
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[var(--text)] uppercase tracking-wider mb-4">
              Contact
            </h3>
            <address className="not-italic text-sm text-[var(--text-light)] space-y-2">
              <p>Damascus, Syria</p>
              <p className="pt-1">
                Email:{' '}
                <Link to="/contact" className="text-[var(--primary)] hover:underline focus:outline-none focus:ring-2 focus:ring-[var(--primary)] rounded">
                  Support Portal
                </Link>
              </p>
            </address>
          </div>

        </div>

        <div className="border-t border-[var(--border)] pt-8 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-sm text-[var(--text-light)]">
            &copy; {currentYear} AGRIMAX Entity. All rights reserved.
          </p>
        </div>

      </Container>
    </footer>
  );
}