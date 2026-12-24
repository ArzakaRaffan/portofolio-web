import { createHmac } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import { NAME_MAX, PAPERS, WORDS_MAX } from "@/lib/notes";

export const dynamic = "force-dynamic";

const SHOWN = 60;
const PER_DAY = 3; // notes from one visitor
const WAITING = 200; // unread notes before the board stops taking new ones

let table = null;
async function database() {
  const sql = neon(process.env.DATABASE_URL);
  table ??= sql`CREATE TABLE IF NOT EXISTS notes (
    id serial PRIMARY KEY,
    words text NOT NULL,
    name text NOT NULL,
    paper text NOT NULL,
    approved boolean NOT NULL DEFAULT false,
    sender text NOT NULL,
    written timestamptz NOT NULL DEFAULT now()
  )`;
  try {
    await table;
  } catch (error) {
    table = null;
    throw error;
  }
  return sql;
}

const closed = (error) => {
  console.error(error.message);
  // Not 502: Cloudflare swaps the body of those for its own page
  return Response.json({ error: "closed" }, { status: 503 });
};

const tidy = (text) => (typeof text === "string" ? text.replace(/[\p{C}\s]+/gu, " ").trim() : "");

/** The notes I have approved, newest first. */
export async function GET() {
  try {
    const sql = await database();
    const notes = await sql`SELECT id, words, name, paper FROM notes WHERE approved ORDER BY id DESC LIMIT ${SHOWN}`;
    return Response.json({ notes }, { headers: { "Cache-Control": "public, s-maxage=60" } });
  } catch (error) {
    return closed(error);
  }
}

/** A new note. It waits for me to set `approved` in the table. */
export async function POST(request) {
  // Only JSON: other sites can not send that without asking first
  if (!request.headers.get("content-type")?.startsWith("application/json")) return Response.json({ error: "json" }, { status: 415 });
  const body = await request.json().catch(() => null);
  const words = tidy(body?.words), name = tidy(body?.name);
  if (!words || words.length > WORDS_MAX || name.length > NAME_MAX || !PAPERS.includes(body.paper)) return Response.json({ error: "note" }, { status: 400 });

  try {
    const sql = await database();
    // Enough to count somebody's notes, without keeping their address
    const address = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-real-ip") ?? "";
    const sender = createHmac("sha256", process.env.DATABASE_URL).update(address).digest("hex");
    const added = await sql`INSERT INTO notes (words, name, paper, sender)
      SELECT ${words}, ${name}, ${body.paper}, ${sender}
      WHERE (SELECT count(*) FROM notes WHERE sender = ${sender} AND written > now() - interval '1 day') < ${PER_DAY}
        AND (SELECT count(*) FROM notes WHERE NOT approved) < ${WAITING}
      RETURNING id, words, name, paper`;
    return added.length ? Response.json({ note: added[0] }, { status: 201 }) : Response.json({ error: "enough" }, { status: 429 });
  } catch (error) {
    return closed(error);
  }
}
