/** Link to another site, opened in a new tab. */
export function Out({ href, children, className = "link", ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      {children}
    </a>
  );
}

/** Section name on the left, content on the right. */
export function Section({ id, title, children }) {
  return (
    <section id={id} className="wrap">
      <div className="grid gap-y-6 border-t border-line py-14 lg:grid-cols-[1fr_3fr] lg:py-20">
        <h2 className="text-[15px] font-medium text-soft">{title}</h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

/** Umami click event (see layout.jsx): which projects get opened. */
export const track = (event, project) => ({ "data-umami-event": event, "data-umami-event-project": project });
