import Image from "next/image";
import { DayNight } from "../_components/DayNight";
import { Rooftop } from "./Rooftop";
import { leave } from "./actions";
import { SignIn } from "./SignIn";
import { prepare } from "@/lib/posts";
import { day, firstPicture, opening, read } from "@/lib/postText";
import { isWriter, missing, ready } from "@/lib/writer";

const greeting = () => {
  const hour = Number(new Intl.DateTimeFormat("en", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Jakarta" }).format());
  return hour < 5 ? "Still up" : hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
};

export default async function Write() {
  if (missing()) return <p className="sheet small">This site does not see a BLOG_PASSWORD. Add it to this project in Vercel, for the Production environment, then redeploy.</p>;
  if (!ready()) return <p className="sheet small">BLOG_PASSWORD is there, but it is too short. Make it at least 8 characters, then redeploy.</p>;
  if (!isWriter()) return <SignIn />;

  const sql = await prepare();
  const posts = (await sql`SELECT id, slug, title, body, published FROM posts ORDER BY published DESC NULLS FIRST, id DESC`).map((post) => ({ ...post, doc: read(post.body) }));
  return (
    <>
      <Rooftop />
      <div className="sheet">
        <div className="flex items-center gap-4 pb-6">
          <div className="mr-auto">
            <p className="text-soft">{greeting()}, Arzaka</p>
            <h1 className="text-[30px] font-semibold leading-tight tracking-[-0.03em]">My posts</h1>
          </div>
          <a href="/write/edit" className="button main">New post</a>
        </div>
        {!posts.length && (
          <div className="border-t border-line pt-5">
            <p className="font-semibold">Nothing written yet</p>
            <p className="text-soft">The first post you publish also puts Blog in the menu of the site.</p>
          </div>
        )}
        <ul className="mb-8">
          {posts.map(({ id, slug, title, doc, published }) => {
            const picture = firstPicture(doc);
            return (
              <li key={id} className="mine">
                {picture ? <Image src={picture.src} alt="" width={picture.width} height={picture.height} sizes="96px" /> : <i className={published ? "sheet-icon done" : "sheet-icon"} />}
                <span className="min-w-0 flex-1">
                  <a href={`/write/edit?id=${id}`} className="open">{title}</a>
                  {opening(doc, 90) && <span className="block truncate text-[15px]">{opening(doc, 90)}</span>}
                  <span className="block text-[14px] text-soft">{published ? `Published ${day(published)}` : <b className="font-medium text-ink">Draft</b>}</span>
                </span>
                {published && <a href={`/blog/${slug}`} className="link relative py-2 text-[14px]">Read</a>}
              </li>
            );
          })}
        </ul>
        <div className="mt-auto flex items-center gap-6 border-t border-line pt-3 text-[15px] font-medium">
          <a href="/" className="mr-auto nav-link">Back to the site</a>
          <form action={leave}><button className="py-2 hover:underline">Sign out</button></form>
          <DayNight />
        </div>
      </div>
    </>
  );
}
