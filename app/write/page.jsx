import Image from "next/image";
import { DayNight } from "../_components/DayNight";
import { Sprite } from "../_components/Sprite";
import { leave } from "./actions";
import { SignIn } from "./SignIn";
import { prepare } from "@/lib/posts";
import { day, firstPicture, read } from "@/lib/postText";
import { isWriter, missing, ready } from "@/lib/writer";

export default async function Write() {
  if (missing()) return <p className="py-8">This site does not see a BLOG_PASSWORD. Add it to this project in Vercel, for the Production environment, then redeploy.</p>;
  if (!ready()) return <p className="py-8">BLOG_PASSWORD is there, but it is too short. Make it at least 8 characters, then redeploy.</p>;
  if (!isWriter()) return <SignIn />;

  const sql = await prepare();
  const posts = (await sql`SELECT id, slug, title, body, published FROM posts ORDER BY published DESC NULLS FIRST, id DESC`).map((post) => ({ ...post, doc: read(post.body) }));
  return (
    <>
      <div className="flex items-center gap-6 border-b border-line py-3 text-[15px] font-medium">
        <a href="/" className="mr-auto nav-link">Back to the site</a>
        <form action={leave}><button className="py-2 text-soft hover:underline">Sign out</button></form>
        <DayNight />
      </div>
      <div className="flex items-center gap-4 pb-6 pt-8">
        <h1 className="mr-auto text-[30px] font-semibold tracking-[-0.03em]">My posts</h1>
        <a href="/write/edit" className="button main">New post</a>
      </div>
      {!posts.length && (
        <div className="rounded-lg bg-[--tint] px-6 py-10">
          <Sprite name="typewriter" />
          <p className="mt-4 font-semibold">Nothing written yet</p>
          <p className="text-soft">The first post you publish also puts Blog in the menu of the site.</p>
        </div>
      )}
      <ul>
        {posts.map(({ id, slug, title, doc, published }) => {
          const picture = firstPicture(doc);
          return (
            <li key={id} className="mine">
              {picture && <Image src={picture.src} alt="" width={picture.width} height={picture.height} sizes="72px" />}
              <span className="min-w-0 flex-1">
                <a href={`/write/edit?id=${id}`} className="open">{title}</a>
                <span className="block text-[14px] text-soft">{published ? `Published ${day(published)}` : <b className="font-medium text-ink">Draft</b>}</span>
              </span>
              {published && <a href={`/blog/${slug}`} className="link relative py-2 text-[14px]">Read</a>}
            </li>
          );
        })}
      </ul>
    </>
  );
}
