const BLOCK = /^(#{1,6}|>|[-*]|\d+\.)\s+(?=\S)/;
// Only after a space, so 5*3*2 stays what it is
const WORDS = /(^|\s)(?:\*\*([^*\n]+)\*\*|\*([^*\n]+)\*|\[([^\]\n]+)\]\((https?:[^\s)]+|\/[^\s)]*)\))/g;

export const hasMarkdown = (text) => text.split("\n").some((line) => BLOCK.test(line) || line.search(WORDS) >= 0);

function styled(node) {
  if (node.type !== "text" || node.marks) return [node];
  const pieces = [];
  let done = 0;
  for (const found of node.text.matchAll(WORDS)) {
    const [all, before, bold, italic, label, href] = found;
    const mark = bold ? { type: "bold" } : italic ? { type: "italic" } : { type: "link", attrs: { href } };
    pieces.push({ type: "text", text: node.text.slice(done, found.index) + before }, { type: "text", text: bold ?? italic ?? label, marks: [mark] });
    done = found.index + all.length;
  }
  return [...pieces, { type: "text", text: node.text.slice(done) }].filter(({ text }) => text);
}

const paragraph = (lines) => ({ type: "paragraph", content: lines.flatMap((line, i) => (i ? [{ type: "hardBreak" }, ...line] : line)) });
const items = (lines) => lines.map((line) => ({ type: "listItem", content: [paragraph([line])] }));

const BUILD = {
  text: (lines) => [paragraph(lines)],
  "#": (lines, sign) => lines.map((content) => ({ type: "heading", attrs: { level: sign.length > 2 ? 3 : 2 }, content })),
  ">": (lines) => [{ type: "blockquote", content: [paragraph(lines)] }],
  "-": (lines) => [{ type: "bulletList", content: items(lines) }],
  "*": (lines) => [{ type: "bulletList", content: items(lines) }],
  1: (lines, sign) => [{ type: "orderedList", attrs: { start: parseInt(sign, 10) }, content: items(lines) }],
};

/** A paragraph with Markdown left in it becomes the headings, lists and quotes it stands for. */
export function tidy(node) {
  if (node.type !== "paragraph") return [node];
  const lines = [[]];
  for (const part of node.content ?? []) {
    if (part.type === "hardBreak") lines.push([]);
    else lines[lines.length - 1].push(part);
  }
  const groups = [];
  for (const line of lines) {
    const [first, ...rest] = line;
    const sign = first?.type === "text" && !first.marks ? first.text.match(BLOCK) : null;
    const kind = !sign ? "text" : /\d/.test(sign[1]) ? "1" : sign[1][0];
    const words = (sign ? [{ ...first, text: first.text.slice(sign[0].length) }, ...rest] : line).flatMap(styled);
    const last = groups[groups.length - 1];
    if (last?.kind === kind && last.sign.length === (sign?.[1] ?? "").length) last.lines.push(words);
    else groups.push({ kind, sign: sign?.[1] ?? "", lines: [words] });
  }
  return groups.flatMap(({ kind, sign, lines: own }) => BUILD[kind](own, sign));
}
