/** Link to another site, opened in a new tab. */
export function Out({ href, children, className = "link", ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      {children}
    </a>
  );
}
