import { Reveal } from './Reveal';

interface SectionHeaderProps {
  eyebrow: string;
  lines: string[];
  description?: string;
  theme?: 'dark' | 'light';
  align?: 'left' | 'center';
  accentColor?: 'red' | 'gold' | 'maroon';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  lines,
  description,
  theme = 'dark',
  align = 'left',
  accentColor = 'red',
  className = '',
}: SectionHeaderProps) {
  const isLight = theme === 'light';
  const lineAccent =
    accentColor === 'gold'
      ? 'bg-[#E8B93A]'
      : accentColor === 'maroon'
        ? 'bg-[#43101F]'
        : 'bg-[#D91E2A]';

  const alignClasses =
    align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';

  return (
    <Reveal className={`flex flex-col max-w-3xl ${alignClasses} ${className}`}>
      <div className="flex items-center gap-3.5 mb-5">
        <span className={`inline-block h-[2px] w-8 ${lineAccent}`} aria-hidden="true" />
        <span
          className={`font-descriptor text-[0.7rem] md:text-[0.74rem] ${
            isLight ? 'text-[#43101F]' : 'text-[#E8B93A]'
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={`font-display text-[clamp(2rem,4.6vw,3.85rem)] leading-[0.98] ${
          isLight ? 'text-[#16161D]' : 'text-[#F6F3F1]'
        }`}
      >
        {lines.map((line, i) => (
          <span key={line} className={i === lines.length - 1 && lines.length > 1 ? 'block text-[#D91E2A]' : 'block'}>
            {line}
          </span>
        ))}
      </h2>

      {description && (
        <p
          className={`mt-6 text-[0.98rem] md:text-[1.06rem] leading-[1.7] max-w-2xl ${
            isLight ? 'text-[#16161D]/72' : 'text-[#F6F3F1]/72'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
