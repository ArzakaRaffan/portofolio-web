import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Out } from "./ui";
import "../blog.css";

// The editor adds the size to the address, so the text below does not jump when a picture loads.
// Spans, because Markdown puts pictures inside a paragraph.
function Picture({ src, alt }) {
  const size = new URLSearchParams(src.split("?")[1]);
  return (
    <span className="picture">
      <img src={src} alt={alt} width={size.get("w") ?? undefined} height={size.get("h") ?? undefined} loading="lazy" />
      {alt && <span aria-hidden="true">{alt}</span>}
    </span>
  );
}

const Anchor = ({ href, children }) => (/^https?:/.test(href) ? <Out href={href}>{children}</Out> : <a href={href} className="link">{children}</a>);

/** The body of a post, written in Markdown. The title is the only h1. */
export const PostBody = ({ children }) => (
  <div className="post"><Markdown remarkPlugins={[remarkGfm]} components={{ h1: "h2", img: Picture, a: Anchor }}>{children}</Markdown></div>
);
