interface BrandLogoProps {
  className?: string;
  alt?: string;
}

export function BrandLogo({
  className = 'h-[28px] w-auto',
  alt = 'stylianos',
}: BrandLogoProps) {
  return (
    <img
      src="/assets/stylianos-logo.svg"
      alt={alt}
      width={145}
      height={44}
      className={`brand-logo block select-none object-contain ${className}`}
      draggable={false}
    />
  );
}
