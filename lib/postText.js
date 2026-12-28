import { tidy } from "./markdown";

/** The address of a post, from its title. */
export const slugOf = (title) => title.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").slice(0, 80).replace(/^-|-$/g, "");

const lines = (text) => text.split("\n").flatMap((line, i) => [...(i ? [{ type: "hardBreak" }] : []), ...(line ? [{ type: "text", text: line }] : [])]);

/** A post is stored as the document of the editor, with its cover next to the text. My first drafts are plain text. */
export function read(body) {
  const { content, cover } = body.startsWith('{"type":"doc"') ? JSON.parse(body) : { content: body.split(/\n{2,}/).map((text) => ({ type: "paragraph", content: lines(text) })) };
  return { type: "doc", content: content.flatMap(tidy), cover };
}

const textOf = ({ type, text, content = [] }) => (type === "hardBreak" ? " " : text ?? content.map(textOf).join(type === "paragraph" || type === "heading" ? "" : " "));

/** All words of a post, without the captions. */
export const wordsOf = (doc) => textOf({ ...doc, content: doc.content.filter(({ type }) => type !== "picture") }).replace(/\s+/g, " ").trim();

export function opening(doc, length) {
  const text = wordsOf(doc);
  return text.length <= length ? text : `${text.slice(0, text.lastIndexOf(" ", length))}...`;
}

/** What stands for a post elsewhere: the photo I chose as its cover, or else its first picture. */
export const photoOf = ({ cover, content }) => (typeof cover === "object" ? cover : content.find(({ type }) => type === "picture")?.attrs);
/** As wide as the text, but a portrait never gets taller than a screen. */
export const pictureWidth = ({ width, height }) => `min(100%, ${Math.round((620 * width) / height)}px)`;
export const day = (date) => new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
export const minutes = (doc) => Math.max(1, Math.round(wordsOf(doc).split(" ").length / 200));
