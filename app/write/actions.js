"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { database, prepare } from "@/lib/posts";
import { slugOf } from "@/lib/postText";
import { isWriter, signIn, signOut } from "@/lib/writer";

const TRIES = 10; // wrong passwords an hour, from everybody together

export async function enter(_, form) {
  const sql = await prepare();
  // Counted before the password is checked, so many tries at once do not slip through
  const [{ tries }] = await sql`INSERT INTO guesses (hour, tries) VALUES (date_trunc('hour', now()), 1)
    ON CONFLICT (hour) DO UPDATE SET tries = guesses.tries + 1 RETURNING tries`;
  if (tries > TRIES) return "Too many wrong passwords. Wait until the next hour.";
  if (!signIn(String(form.get("password")))) return "That is not the password.";
  await sql`DELETE FROM guesses`;
  redirect("/write");
}

export async function leave() {
  signOut();
  redirect("/write");
}

const refresh = (slug) => ["/", "/blog", `/blog/${slug}`].forEach((path) => revalidatePath(path));

/** Saves a new post or an old one. `live` says whether everybody can read it. */
export async function save({ id, title, body, live }) {
  if (!isWriter()) return { error: "You are signed out. Sign in from another tab, then save again." };
  const slug = slugOf(title);
  if (!slug) return { error: "Give it a title first." };

  const sql = await prepare();
  try {
    // The address stays the same once people may have linked to it
    const [post] = id
      ? await sql`UPDATE posts SET title = ${title.trim()}, body = ${body}, slug = CASE WHEN published IS NULL THEN ${slug} ELSE slug END,
          published = CASE WHEN ${live} THEN COALESCE(published, now()) END WHERE id = ${id} RETURNING id, slug`
      : await sql`INSERT INTO posts (title, body, slug, published) VALUES (${title.trim()}, ${body}, ${slug}, CASE WHEN ${live} THEN now() END) RETURNING id, slug`;
    if (!post) return { error: "This post was deleted." };
    refresh(post.slug);
    return post;
  } catch (error) {
    if (error.code === "23505") return { error: "Another post already has this title." };
    throw error;
  }
}

export async function remove(id) {
  if (!isWriter()) return;
  const [post] = await database()`DELETE FROM posts WHERE id = ${id} RETURNING slug`;
  if (post) refresh(post.slug);
  redirect("/write");
}
