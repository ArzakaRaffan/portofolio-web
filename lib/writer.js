import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const DAYS = 30;
const password = () => process.env.BLOG_PASSWORD ?? "";
const same = (a, b) => timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());
// Changing the password signs out every browser
const sign = (until) => createHmac("sha256", password()).update(`writer ${until}`).digest("hex");

export const missing = () => !password();

/** A short password could be guessed by trying, so nobody gets in with one. */
export const ready = () => password().length >= 16;

export function signIn(given) {
  if (!ready() || !same(given, password())) return false;
  const until = Date.now() + DAYS * 24 * 60 * 60 * 1000;
  cookies().set("writer", `${until}.${sign(until)}`, { httpOnly: true, secure: true, sameSite: "strict", path: "/", expires: until });
  return true;
}

export const signOut = () => cookies().delete("writer");

export function isWriter() {
  const [until = "", mark = ""] = (cookies().get("writer")?.value ?? "").split(".");
  return ready() && same(mark, sign(until)) && Number(until) > Date.now();
}
