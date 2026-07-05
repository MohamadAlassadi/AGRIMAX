import React from 'react';
import clsx from 'clsx';

const Button = React.forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  disabled = false,
  className,
  type = 'button',
  ...props
}, ref) => {
  
  // 1. Base architectural tokens for all button iterations
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

  // 2. Strict variant maps isolated from layout structural tokens
  const variants = {
    primary: 'bg-[var(--primary)] text-[var(--text-white)] hover:bg-[var(--primary-dark)] focus-visible:ring-[var(--primary)]',
    text: 'text-[var(--text-white)] focus-visible:ring-[var(--primary)]',
    secondary: 'bg-[var(--secondary)] text-[var(--secondary-text)] hover:bg-[var(--secondary-hover)] focus-visible:ring-[var(--primary)]',
    outline: 'border border-[var(--border)] bg-transparent text-[var(--text)] hover:bg-[var(--hover)] focus-visible:ring-[var(--primary)]',
    ghost: 'bg-transparent text-[var(--text)] hover:bg-[var(--hover)] focus-visible:ring-[var(--primary)]',
  };

  // 3. Size configurations maintaining appropriate visual weight and line-heights
  const sizes = {
    sm: 'h-9 px-3 text-sm',
    md: 'h-10 px-4 text-base',
    lg: 'h-11 px-6 text-lg',
  };

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={clsx(
        baseStyles,
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {isLoading ? (
        <>
          <svg 
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" 
            fill="none" 
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span>Loading...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
});

Button.displayName = 'Button';
export default Button;