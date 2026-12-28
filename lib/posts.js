import { neon } from "@neondatabase/serverless";
import { read } from "./postText";

/** Always asks the database. For writing, and for the pages where I write. */
export const database = () => neon(process.env.DATABASE_URL, { fetchOptions: { cache: "no-store" } });

/** Creates the tables when they are not there yet. */
export async function prepare() {
  const sql = database();
  await sql`CREATE TABLE IF NOT EXISTS posts (
    id serial PRIMARY KEY,
    slug text NOT NULL UNIQUE,
    title text NOT NULL,
    body text NOT NULL,
    published timestamptz
  )`;
  await sql`CREATE TABLE IF NOT EXISTS pictures (id uuid PRIMARY KEY, type text NOT NULL, bytes bytea NOT NULL)`;
  await sql`CREATE TABLE IF NOT EXISTS guesses (hour timestamptz PRIMARY KEY, tries integer NOT NULL)`;
  return sql;
}

/** Published posts, newest first. Next keeps the answer until a post is saved. */
export async function published() {
  if (!process.env.DATABASE_URL) return [];
  try {
    const posts = await neon(process.env.DATABASE_URL)`SELECT slug, title, body, published FROM posts WHERE published IS NOT NULL ORDER BY published DESC`;
    return posts.map(({ body, ...post }) => ({ ...post, doc: read(body) }));
  } catch (error) {
    if (error.code === "42P01") return []; // no table yet, so nothing was ever saved
    throw error;
  }
}
