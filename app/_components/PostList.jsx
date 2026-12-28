import Image from "next/image";
import { day, minutes, opening, photoOf } from "@/lib/postText";
import "../blog.css";

/** How many pictures covers() in scripts/room.py draws. */
export const COVERS = 6;
// Without a cover the title picks one, so a post keeps its own
const drawnFor = (title) => [...title].reduce((sum, letter) => sum + letter.codePointAt(0), 0) % COVERS;

/** A photo, or the number of a drawn picture. */
export const Cover = ({ cover, sizes, priority }) => (typeof cover === "number"
  ? <i className="cover" style={{ "--cover": cover }} />
  : <Image src={cover.src} alt="" width={cover.width} height={cover.height} sizes={sizes} priority={priority} className="cover" />);

/** A post as a print. */
export function Print({ title, doc, href, children }) {
  return (
    <div className="print">
      <Cover cover={doc.cover ?? photoOf(doc) ?? drawnFor(title)} sizes="280px" />
      <h3><a href={href} className="open">{title}</a></h3>
      <p className="mt-1 line-clamp-2 text-[14px] leading-snug text-soft">{opening(doc, 90)}</p>
      <p className="mt-auto flex items-center pt-3 text-[13px] text-soft">{children}</p>
    </div>
  );
}

export const PostPrint = ({ slug, title, doc, published }) => <Print title={title} doc={doc} href={slug && `/blog/${slug}`}>{day(published)}, {minutes(doc)} min read</Print>;

/** Prints on a line above the desk where I write. With `swipe` a phone shows them next to each other. */
export const PostList = ({ posts, swipe }) => (
  <div className="skyline">
    <div className="scene rooftop"><i className="cat" /></div>
    <ul className={swipe ? "line swipe" : "line"}>{posts.map((post) => <li key={post.slug}><PostPrint {...post} /></li>)}</ul>
  </div>
);
