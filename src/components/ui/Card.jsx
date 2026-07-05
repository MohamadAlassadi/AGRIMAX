// src/components/ui/Card.jsx
import React from 'react';

export default function Card({ children, className = '', hoverEffect = true }) {
  const baseStyles = 'p-6 rounded-2xl bg-[var(--surface)] dark:bg-[var(--surface)] border border-[var(--border)] dark:border-[var(--border)] shadow-sm';
  const hoverStyles = hoverEffect ? 'hover:shadow-md hover:border-[var(--border)]/60 dark:hover:border-[var(--border)] transition-all duration-200' : '';

  return (
    <div className={`${baseStyles} ${hoverStyles} ${className}`}>
      {children}
    </div>
  );
}