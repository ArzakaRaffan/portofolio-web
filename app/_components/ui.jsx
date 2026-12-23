/** Diagonal arrow for links that leave the site. */
export function Arrow({ className = "h-3 w-3" }) {
  return (
    <svg viewBox="0 0 12 12" className={`inline-block shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M2 10 L10 2 M4 2 H10 V8" />
    </svg>
  );
}

/** Link to another site, opened in a new tab. */
export function Out({ href, children, className = "link", ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      {children}
    </a>
  );
}
