import { notFound, redirect } from "next/navigation";
import { Editor } from "../Editor";
import { prepare } from "@/lib/posts";
import { isWriter } from "@/lib/writer";

/** Without an id it is a new post. The id is not part of the path, or the editor would start over after the first save. */
export default async function Edit({ searchParams: { id } }) {
  if (!isWriter()) redirect("/write");
  if (!id) return <Editor />;
  if (!/^\d{1,9}$/.test(id)) notFound();
  const sql = await prepare();
  const [post] = await sql`SELECT id, slug, title, body, published IS NOT NULL AS live FROM posts WHERE id = ${id}`;
  return post ? <Editor post={post} /> : notFound();
}
