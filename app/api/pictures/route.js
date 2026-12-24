import { randomUUID } from "node:crypto";
import { prepare } from "@/lib/posts";
import { isWriter } from "@/lib/writer";

const TYPES = ["image/webp", "image/jpeg", "image/png", "image/gif"];
const MAX = 4 * 1024 * 1024; // Vercel refuses bodies over 4.5 MB

/** Stores a picture for a post. The browser has already made it smaller. */
export async function POST(request) {
  if (!isWriter()) return Response.json({ error: "Sign in again." }, { status: 401 });
  const type = request.headers.get("content-type");
  if (!TYPES.includes(type)) return Response.json({ error: "Only pictures." }, { status: 415 });
  const bytes = Buffer.from(await request.arrayBuffer());
  if (!bytes.length || bytes.length > MAX) return Response.json({ error: "Too big, 4 MB at most." }, { status: 413 });

  const id = randomUUID();
  const sql = await prepare();
  await sql`INSERT INTO pictures (id, type, bytes) VALUES (${id}, ${type}, decode(${bytes.toString("base64")}, 'base64'))`;
  return Response.json({ url: `/api/pictures/${id}` }, { status: 201 });
}
