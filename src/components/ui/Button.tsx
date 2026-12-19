import { ArrowRight } from 'lucide-react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'ghostLight' | 'ghostDark' | 'blue';

interface BaseProps {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  showArrow?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonProps = BaseProps &
  (
    | (Omit<LinkProps, 'className' | 'children'> & { to: string; href?: undefined })
    | (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; to?: undefined })
    | (ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined; to?: undefined })
  );

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[#D91E2A] text-white hover:bg-[#B81621] border border-[#D91E2A] hover:border-[#B81621]',
  secondary:
    'bg-[#43101F] text-[#F6F3F1] hover:bg-[#5A192D] border border-[#5A192D]/80',
  ghostLight:
    'bg-[#16161D]/35 text-white border border-white/75 hover:border-white hover:bg-white hover:text-[#16161D]',
  ghostDark:
    'bg-transparent text-[#16161D] border border-[#16161D]/25 hover:border-[#43101F] hover:bg-[#43101F] hover:text-[#F6F3F1]',
  blue:
    'bg-[#1B4FA8] text-white hover:bg-[#2B6AD4] border border-[#1B4FA8] hover:border-[#2B6AD4]',
};

const sizeStyles: Record<NonNullable<BaseProps['size']>, string> = {
  sm: 'px-5 py-2.5 text-[0.7rem] tracking-[0.18em]',
  md: 'px-7 py-3.5 text-[0.74rem] tracking-[0.18em]',
  lg: 'px-8 py-4 text-[0.78rem] tracking-[0.19em]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  showArrow = true,
  children,
  className = '',
  ...props
}: ButtonProps) {
  const classes = [
    'group inline-flex items-center justify-center gap-3 font-semibold uppercase whitespace-nowrap',
    'transition-all duration-300 ease-out cursor-pointer',
    variant === 'primary' || variant === 'blue' || variant === 'secondary'
      ? 'wox-clip-btn'
      : '',
    variantStyles[variant],
    sizeStyles[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if ('to' in props && props.to !== undefined) {
    const linkProps = props as Omit<LinkProps, 'className' | 'children'>;
    return (
      <Link className={classes} {...linkProps}>
        {content}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const anchorProps = props as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
