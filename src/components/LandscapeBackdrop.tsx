const ILLUSTRATION_SRC =
  '/assets/aistudio/Whimsical_Journey_Through_a_Living_Book_64ff186c.png';

interface LandscapeBackdropProps {
  variant?: 'hero' | 'card' | 'footer' | 'banner';
  className?: string;
}

export function LandscapeBackdrop({
  variant = 'hero',
  className = '',
}: LandscapeBackdropProps) {
  const objectPosition =
    variant === 'banner'
      ? 'object-[50%_42%]'
      : variant === 'footer'
        ? 'object-[50%_54%]'
        : variant === 'card'
          ? 'object-[50%_46%]'
          : 'object-[50%_48%]';

  return (
    <div
      aria-hidden="true"
      className={`landscape-frame relative overflow-hidden bg-[#f2ecf3] ${className}`}
    >
      <img
        src={ILLUSTRATION_SRC}
        alt=""
        decoding="async"
        className={`h-full w-full object-cover ${objectPosition} ${
          variant === 'hero'
            ? 'opacity-60'
            : variant === 'footer'
              ? 'opacity-55'
              : variant === 'banner'
                ? 'opacity-85'
                : 'opacity-100'
        }`}
      />

      {variant === 'hero' && (
        <>
          <div className="landscape-scrim pointer-events-none absolute inset-0 bg-[#f3efea]/28" />
          <div className="landscape-fade-bottom pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#f3efea] via-[#f3efea]/80 to-transparent" />
        </>
      )}
      {variant === 'banner' && (
        <div className="landscape-fade-bottom pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#f3efea] via-[#f3efea]/70 to-transparent" />
      )}
      {variant === 'footer' && (
        <div className="landscape-footer-scrim pointer-events-none absolute inset-0 bg-gradient-to-b from-[#f3efea]/82 via-[#f3efea]/68 to-[#f3efea]/82" />
      )}
    </div>
  );
}
