import { database } from "@/lib/posts";

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

/** A picture never changes, so every cache on the way may keep it. */
export async function GET(request, { params }) {
  if (!UUID.test(params.id)) return new Response(null, { status: 404 });
  const [picture] = await database()`SELECT type, encode(bytes, 'base64') AS bytes FROM pictures WHERE id = ${params.id}`;
  if (!picture) return new Response(null, { status: 404 });
  return new Response(Buffer.from(picture.bytes, "base64"), {
    headers: { "Content-Type": picture.type, "X-Content-Type-Options": "nosniff", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
