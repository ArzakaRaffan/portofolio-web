import { Node } from "@tiptap/core";
import { pictureWidth } from "@/lib/postText";

/** A picture with its caption below, which is ordinary text inside it. */
export const Picture = Node.create({
  name: "picture",
  group: "block",
  content: "text*",
  marks: "",
  isolating: true,
  draggable: true,
  addAttributes: () => ({ src: {}, width: {}, height: {} }),
  parseHTML: () => [{ tag: "figure[data-src]", getAttrs: ({ dataset }) => ({ src: dataset.src, width: Number(dataset.width), height: Number(dataset.height) }), contentElement: "figcaption" }],
  renderHTML: ({ node: { attrs } }) => [
    "figure", { "data-src": attrs.src, "data-width": attrs.width, "data-height": attrs.height },
    ["img", { src: attrs.src, width: attrs.width, height: attrs.height, alt: "", style: `width: ${pictureWidth(attrs)}` }],
    ["figcaption", 0],
  ],
  addCommands: () => ({
    /** Goes below the block with the cursor, or in its place when that is an empty line. */
    addPicture: (attrs) => ({ state, chain }) => {
      const { $from, to } = state.selection;
      const end = $from.depth ? $from.after(1) : to;
      const emptyLine = $from.depth === 1 && $from.parent.type.name === "paragraph" && !$from.parent.content.size;
      const from = emptyLine ? $from.before(1) : end;
      // The new picture is 2 long, the cursor goes in the line after it
      return chain().insertContentAt({ from, to: end }, [{ type: "picture", attrs }, { type: "paragraph" }]).setTextSelection(from + 3).run();
    },
  }),
  addKeyboardShortcuts() {
    return {
      // Enter leaves the caption
      Enter: ({ editor }) => {
        const { $from } = editor.state.selection;
        if ($from.parent.type.name !== this.name) return false;
        return editor.chain().insertContentAt($from.after(), { type: "paragraph" }).setTextSelection($from.after() + 1).run();
      },
      Backspace: ({ editor }) => {
        const { $from } = editor.state.selection;
        return $from.parent.type.name === this.name && !$from.parent.content.size && editor.commands.deleteNode(this.name);
      },
    };
  },
});
