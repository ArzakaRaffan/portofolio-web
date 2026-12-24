/** The address of a post, from its title. */
export const slugOf = (title) => title.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").slice(0, 80).replace(/^-|-$/g, "");

/** The start of a post without the Markdown. */
export function opening(body, length) {
  const text = body
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^[\s>#*-]+/gm, " ")
    .replace(/[*_`~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return text.length <= length ? text : `${text.slice(0, text.lastIndexOf(" ", length))}...`;
}

/** Only my own uploads, those can be made smaller. */
export const firstPicture = (body) => body.match(/!\[[^\]]*\]\((\/api\/pictures\/[^)\s]+)/)?.[1];
export const day = (date) => new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
export const minutes = (body) => Math.max(1, Math.round(body.split(/\s+/).length / 200));
