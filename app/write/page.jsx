import { leave } from "./actions";
import { SignIn } from "./SignIn";
import { prepare } from "@/lib/posts";
import { day } from "@/lib/postText";
import { isWriter, missing, ready } from "@/lib/writer";

export default async function Write() {
  if (missing()) return <p>This site does not see a BLOG_PASSWORD. Add it to this project in Vercel, for the Production environment, then redeploy.</p>;
  if (!ready()) return <p>BLOG_PASSWORD is there, but it is too short. Make it at least 16 characters, then redeploy.</p>;
  if (!isWriter()) return <SignIn />;

  const sql = await prepare();
  const posts = await sql`SELECT id, slug, title, published FROM posts ORDER BY published DESC NULLS FIRST, id DESC`;
  return (
    <>
      <div className="flex flex-wrap items-center gap-3 border-b border-line pb-5">
        <h1 className="mr-auto text-[28px] font-semibold tracking-[-0.03em]">My posts</h1>
        <a href="/write/edit" className="button main">New post</a>
        <form action={leave}><button className="button">Sign out</button></form>
      </div>
      {!posts.length && <p className="py-6 text-soft">Nothing yet.</p>}
      <ul>
        {posts.map(({ id, slug, title, published }) => (
          <li key={id} className="flex flex-wrap items-baseline gap-x-5 gap-y-1 border-b border-line py-4">
            <a href={`/write/edit?id=${id}`} className="mr-auto font-semibold hover:underline">{title}</a>
            <span className="text-[14px] text-soft">{published ? day(published) : "Draft"}</span>
            {published && <a href={`/blog/${slug}`} className="link text-[14px]">Read</a>}
          </li>
        ))}
      </ul>
    </>
  );
}
