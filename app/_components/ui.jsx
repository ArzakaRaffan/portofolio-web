/** Link to another site, opened in a new tab. */
export function Out({ href, children, className = "link", ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      {children}
    </a>
  );
}

export function Section({ id, title, children, className = "" }) {
  return (
    <section id={id} className={`mt-16 scroll-mt-20 sm:mt-20 ${className}`}>
      <h2 className="border-b border-line pb-3 text-[24px] font-semibold tracking-[-0.03em]">{title}</h2>
      {children}
    </section>
  );
}

/** Umami click event (see layout.jsx): which projects get opened. */
export const track = (event, project) => ({ "data-umami-event": event, "data-umami-event-project": project });
