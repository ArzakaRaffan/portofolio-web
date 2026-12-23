/** Link to another site, opened in a new tab. */
export function Out({ href, children, className = "link", ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      {children}
    </a>
  );
}

/** Umami click event (see layout.jsx): which projects get opened. */
export const track = (event, project) => ({ "data-umami-event": event, "data-umami-event-project": project });
