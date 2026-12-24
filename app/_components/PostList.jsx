import Image from "next/image";
import { day, firstPicture, minutes, opening } from "@/lib/postText";
import "../blog.css";

export const PostList = ({ posts }) => (
  <ul>
    {posts.map(({ slug, title, body, published }) => {
      const picture = firstPicture(body);
      return (
        <li key={slug} className="border-b border-line">
          <a href={`/blog/${slug}`} className="entry">
            <span className="min-w-0 flex-1">
              <h3>{title}</h3>
              <span className="text-soft max-sm:line-clamp-3 sm:block">{opening(body, 140)}</span>
              <span className="mt-1 block text-[14px] text-soft">{day(published)}, {minutes(body)} min read</span>
            </span>
            {picture && <Image src={picture} alt="" width={112} height={84} />}
          </a>
        </li>
      );
    })}
  </ul>
);
