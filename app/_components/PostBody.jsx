import Image from "next/image";
import { Out } from "./ui";
import { pictureWidth } from "@/lib/postText";
import "../blog.css";

const BLOCKS = { paragraph: "p", bulletList: "ul", orderedList: "ol", listItem: "li", blockquote: "blockquote", horizontalRule: "hr", hardBreak: "br" };
const MARKS = { bold: "strong", italic: "em", strike: "s", code: "code" };

const words = ({ text, marks = [] }) => marks.reduce((inside, { type, attrs }) => {
  if (type === "link") return /^https?:/.test(attrs.href) ? <Out href={attrs.href}>{inside}</Out> : <a href={attrs.href} className="link">{inside}</a>;
  const Tag = MARKS[type];
  return <Tag>{inside}</Tag>;
}, text);

/** One piece of the document of the editor, with everything inside it. */
function Piece({ node }) {
  const { type, attrs, content } = node;
  if (type === "text") return words(node);
  const inside = content?.map((child, i) => <Piece key={i} node={child} />);
  if (type === "heading") return attrs.level === 2 ? <h2>{inside}</h2> : <h3>{inside}</h3>;
  if (type === "codeBlock") return <pre><code>{inside}</code></pre>;
  if (type === "picture") {
    return (
      <figure>
        <Image src={attrs.src} alt={content?.[0].text ?? ""} width={attrs.width} height={attrs.height} sizes="(max-width: 700px) 100vw, 660px" style={{ width: pictureWidth(attrs) }} />
        {content && <figcaption>{inside}</figcaption>}
      </figure>
    );
  }
  const Tag = BLOCKS[type];
  return <Tag start={type === "orderedList" ? attrs.start : undefined}>{inside}</Tag>;
}

/** The body of a post. The title is the only h1. */
export const PostBody = ({ doc }) => <div className="post">{doc.content.map((node, i) => <Piece key={i} node={node} />)}</div>;
