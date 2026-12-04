// src/components/mentoria/MentoringCTA.jsx

"use client";

import { ArrowRight } from 'lucide-react';
import { trackMentoringCTA } from '@/utils/tracking';

const MentoringCTA = ({
  label = 'CONHECER A MENTORIA',
  href = '#oferta',
  source = 'unknown',
  variant = 'primary',
  className = '',
}) => {

  const baseStyles = `
    group inline-flex min-h-12
    w-full items-center justify-center
    gap-3 rounded-lg px-6 py-4
    text-center text-sm font-bold
    transition-colors duration-300
    focus-visible:outline-2
    focus-visible:outline-offset-4
    focus-visible:outline-[#E7C66A]
    sm:w-auto sm:px-8
  `;

  const variants = {
    primary: `
      bg-linear-to-r
      from-[#B18C3E]
      via-[#E7C66A]
      to-[#D4AF37]
      text-[#090909]
      shadow-lg shadow-[#B18C3E]/10
      hover:shadow-[#B18C3E]/30
    `,

    secondary: `
      border border-[#B18C3E]/40
      bg-[#171717]
      text-[#E7C66A]
      hover:border-[#E7C66A]
      hover:bg-[#252117]
    `,
  };

  const handleClick = () => {
    trackMentoringCTA(source, href);
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      data-cta-source={source}
      className={`
        ${baseStyles}
        ${variants[variant] ?? variants.primary}
        ${className}
      `}
    >

      <span>{label}</span>

      <ArrowRight
        aria-hidden="true"
        className="
          h-5 w-5 shrink-0
          transition-transform duration-300
          group-hover:translate-x-1
          motion-reduce:transition-none
          motion-reduce:transform-none
        "
      />

    </a>
  );
};

export default MentoringCTA;
