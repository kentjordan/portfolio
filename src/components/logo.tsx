/**
 * The KJ mark: the K's leg runs on and becomes the J. The K takes the text
 * color, and the J takes --logo-accent. The same drawing is in src/assets/logo
 * and src/app/icon.svg.
 */
export default function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox='6.5 10 51 45' aria-hidden className={className}>
      <path
        fill='var(--logo-accent, #0071ec)'
        d='M18.58 31.56L31.27 49.02A14.5 14.5 0 0 0 57.5 40.5V10H48.5V40.5A5.5 5.5 0 0 1 38.55 43.73L24.34 24.18Z'
      />
      <path
        fill='currentColor'
        d='M6.5 10L15.5 10L15.5 28.19L29.71 10L41.13 10L15.5 42.81L15.5 54L6.5 54Z'
      />
    </svg>
  );
}
