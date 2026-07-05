// src/components/ui/Badge.jsx
import React from 'react';

export default function Badge({ children, variant = 'default' }) {
  const baseStyles = 'inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium tracking-wide border';

  const variants = {
    default: 'bg-[var(--surface)] text-[var(--text-light)] border-[var(--border)]/60 dark:bg-[var(--secondary)] dark:text-[var(--text-light)] dark:border-[var(--border)]',
    success: 'bg-[var(--success)] text-[var(--success-text)] border-[var(--success-border)]/60 dark:bg-[var(--surface-muted)]/30 dark:text-[var(--text)] dark:border-[var(--border)]/30',
    warning: 'bg-[var(--warning)] text-[var(--warning-text)] border-[var(--warning-border)]/60 dark:bg-[var(--surface-muted)]/30 dark:text-[var(--text)] dark:border-[var(--border)]/30',
  };

  return (
    <span className={`${baseStyles} ${variants[variant]}`}>
      {children}
    </span>
  );
}