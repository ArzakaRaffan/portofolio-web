/** Caret-prompt mark: "^" + "_" reads as an A with a terminal cursor. */
export function Logo({ className }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M14 72 L42 20 L70 72" fill="none" stroke="currentColor" strokeWidth="13" />
      <rect x="62" y="76" width="28" height="12" className="fill-bus" />
    </svg>
  );
}
