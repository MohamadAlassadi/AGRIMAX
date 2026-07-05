import React from 'react';
import clsx from 'clsx';

export default function SectionTitle({ 
  title,
  subtitle,
  align = 'center',
  className,
  ...props
}) {
  
  // Align mappings mapped strictly to Tailwind alignments
  const alignments = {
    left: 'text-left items-start',
    center: 'text-center items-center',
  };

  return (
    <div 
      className={clsx(
        'flex flex-col space-y-3 md:space-y-4', 
        alignments[align],
        className
      )}
      {...props}
    >
      <h2 className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl md:text-4xl">
        {title}
      </h2>
      
      {subtitle && (
        <p className="max-w-2xl text-base text-[var(--text-light)] sm:text-lg md:text-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
};