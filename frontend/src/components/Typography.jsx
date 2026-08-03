import * as React from 'react';

import { cn } from '@/lib/utils';

export default function Typography({
  as,
  children,
  weight = 'regular',
  className,
  color = 'dark',
  font = 'jkt',
  variant = 'p',
  ...props
}) {
  const Component = as || 'p';

  return (
    <Component
      className={cn(
        // *=============== FONT ==================
        font === 'jkt' && 'font-jkt',
        font === 'teko' && 'font-teko',
        font === 'inter' && 'font-inter',

        // *=============== FONT-WEIGHT ==================
        weight === 'regular' && 'font-normal',
        weight === 'medium' && 'font-medium',
        weight === 'semibold' && 'font-semibold',
        weight === 'bold' && 'font-bold',

        // *=============== VARIANT-TAG ==================
        variant === 'c1' && 'text-[12px] leading-[24px]', // Fixed: Added missing opening bracket
        variant === 'c2' && 'text-[14px] leading-[24px]',
        variant === 'btn' && 'text-[16px] leading-[24px]',
        variant === 'bt' && 'text-[16px] leading-[24px]',
        variant === 'p' && 'text-[18px] leading-[24px]',
        variant === 't' && 'text-[20px] leading-[24px]',
        variant === 'h6' && 'text-[24px] leading-[32px]',
        variant === 'h5' && 'text-[32px] leading-[48px]',
        variant === 'h4' && 'text-[48px] leading-[64px]',
        variant === 'h3' && 'text-[64px] leading-[84px]',
        variant === 'h2' && 'text-[72px] leading-[90px]',
        variant === 'h1' && 'text-[80px] leading-[96px]',

        // *=============== Font Colors ==================
        color === 'white' && 'text-white',
        color === 'dark' && 'text-dark',
        color === 'blue-sky' && 'text-blue-sky',
        color === 'lightgray' && 'text-lightgray',
        color === 'red' && 'text-red',

        // *=============== OTHERS ==================
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
