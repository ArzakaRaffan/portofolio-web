import Image from "next/image";
import { day, firstPicture, minutes, opening } from "@/lib/postText";
import "../blog.css";

/** How a post looks in a list. With `large` its picture goes on top. */
export function PostCard({ title, doc, published, large }) {
  const picture = firstPicture(doc);
  return (
    <span className={large && picture ? "entry large" : "entry"}>
      <span className="min-w-0 flex-1">
        <h3>{title}</h3>
        <span className="mt-1 line-clamp-3 text-soft">{opening(doc, 150)}</span>
        <span className="mt-2 block text-[14px] text-soft">{day(published)}, {minutes(doc)} min read</span>
      </span>
      {picture && <Image src={picture.src} alt="" width={picture.width} height={picture.height} sizes={large ? "(max-width: 848px) 100vw, 800px" : "128px"} />}
    </span>
  );
}

export const PostList = ({ posts, lead }) => (
  <ul>
    {posts.map((post, i) => (
      <li key={post.slug} className="border-b border-line">
        <a href={`/blog/${post.slug}`}><PostCard {...post} large={lead && i === 0} /></a>
      </li>
    ))}
  </ul>
);
