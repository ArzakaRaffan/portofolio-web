import Image from "next/image";
import { DayNight } from "../_components/DayNight";
import { Rooftop } from "./Rooftop";
import { leave } from "./actions";
import { SignIn } from "./SignIn";
import { prepare } from "@/lib/posts";
import { day, firstPicture, opening, read } from "@/lib/postText";
import { isWriter, missing, ready } from "@/lib/writer";

// How many pictures covers() in scripts/room.py draws
const COVERS = 6;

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
      <div className="wall">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 font-medium">
          <div className="mr-auto max-sm:w-full">
            <p>{greeting()}, Arzaka</p>
            <h1 className="text-[36px] font-semibold leading-tight tracking-[-0.035em]">My posts</h1>
          </div>
          <a href="/" className="nav-link max-sm:mr-auto">Back to the site</a>
          <form action={leave}><button className="nav-link">Sign out</button></form>
          <DayNight />
        </div>
        <ul className="line">
          <li>
            <a href="/write/edit" className="print blank">
              <svg viewBox="0 0 9 9" aria-hidden="true"><path d="M4 0h1v4h4v1H5v4H4V5H0V4h4z" /></svg>
              <b>New post</b>
              {!posts.length && <span className="text-soft">The first one you publish also puts Blog in the menu of the site.</span>}
            </a>
          </li>
          {posts.map(({ id, slug, title, doc, published }) => {
            const picture = firstPicture(doc);
            return (
              <li key={id}>
                <div className="print">
                  {picture ? <Image src={picture.src} alt="" width={picture.width} height={picture.height} sizes="280px" /> : <i style={{ "--cover": id % COVERS }} />}
                  <a href={`/write/edit?id=${id}`} className="open">{title}</a>
                  <p className="line-clamp-2 mt-1 text-[14px] leading-snug text-soft">{opening(doc, 90)}</p>
                  <p className="mt-auto flex items-center pt-3 text-[13px] text-soft">
                    <span className="mr-auto">{published ? day(published) : <b className="draft">Draft</b>}</span>
                    {published && <a href={`/blog/${slug}`} className="link relative">Read</a>}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
