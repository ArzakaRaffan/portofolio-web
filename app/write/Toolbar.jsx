import { useState } from "react";
import { useEditorState } from "@tiptap/react";

const ICONS = {
  picture: "M3 4.5h14v11H3zM3 13l4-4 3.5 3.5L13 10l4 4M13 7.6v.1",
  link: "M8.5 11.5l3-3M9.5 6.5l1.8-1.8a3 3 0 014.2 4.2l-1.8 1.8M10.5 13.5l-1.8 1.8a3 3 0 01-4.2-4.2l1.8-1.8",
  quote: "M4 5v10M8 6h8M8 10h8M8 14h5",
  bullets: "M8 5h9M8 10h9M8 15h9M4 5v.1M4 10v.1M4 15v.1",
  numbers: "M9 5h8M9 10h8M9 15h8M3.5 3.8L4.7 3v4.2M3.3 12.2c.3-1.5 2.6-1.2 2.2.2L3.3 15.500h2.4",
  undo: "M7 4L3.5 7.5 7 11M4 7.500h8a4.2 4.2 0 010 8.400H8",
  redo: "M13 4l3.5 3.500L13 11M16 7.500H8a4.2 4.2 0 000 8.400h4",
  trash: "M4 6h12M8 6V4h4v2M5.5 6l.7 10.500h7.600L14.5 6",
};
const Icon = ({ name }) => <svg viewBox="0 0 20 20" aria-hidden="true"><path d={ICONS[name]} /></svg>;

// Pressing a button must not take the cursor, and the keyboard of a phone, out of the text
const Tool = ({ label, on, run, disabled, children }) => (
  <button type="button" aria-label={label} title={label} aria-pressed={on} disabled={disabled} onMouseDown={(e) => e.preventDefault()} onClick={run}>{children}</button>
);

function LinkField({ editor, onClose }) {
  const [address, setAddress] = useState(editor.getAttributes("link").href ?? "");
  const apply = (e) => {
    e.preventDefault();
    const href = /^(https?:|mailto:|\/)/.test(address) ? address : `https://${address}`;
    const chain = editor.chain().focus().extendMarkRange("link");
    // With nothing selected the address itself becomes the words
    if (editor.state.selection.empty && !editor.isActive("link")) chain.insertContent({ type: "text", text: address, marks: [{ type: "link", attrs: { href } }] }).run();
    else chain.setLink({ href }).run();
    onClose();
  };
  return (
    <form className="tools" onSubmit={apply} onKeyDown={(e) => e.key === "Escape" && onClose()}>
      <input autoFocus required value={address} onChange={(e) => setAddress(e.target.value.trim())} inputMode="url" autoCapitalize="none" placeholder="Paste a link" aria-label="Link" className="field" />
      <button className="named">Add</button>
      {editor.isActive("link") && <button type="button" className="named" onClick={() => { editor.chain().focus().extendMarkRange("link").unsetLink().run(); onClose(); }}>Remove</button>}
      <button type="button" className="named" onClick={onClose}>Cancel</button>
    </form>
  );
}

export function Toolbar({ editor, onPictures }) {
  const [linking, setLinking] = useState(false);
  const on = useEditorState({
    editor,
    selector: () => ({
      ...Object.fromEntries(["bold", "italic", "link", "blockquote", "bulletList", "orderedList", "picture", "heading"].map((name) => [name, editor.isActive(name)])),
      undo: editor.can().undo(), redo: editor.can().redo(),
    }),
  });
  const run = (command, ...options) => () => editor.chain().focus()[command](...options).run();

  if (linking) return <LinkField editor={editor} onClose={() => setLinking(false)} />;
  return (
    <div className="tools" role="toolbar" aria-label="Formatting">
      <label className="tool" title="Add pictures"><Icon name="picture" /><span className="sr-only">Add pictures</span><input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { onPictures([...e.target.files]); e.target.value = ""; }} /></label>
      <Tool label="Heading" on={on.heading} run={run("toggleHeading", { level: 2 })}><b className="text-[17px]">H</b></Tool>
      <Tool label="Bold" on={on.bold} run={run("toggleBold")}><b className="text-[17px]">B</b></Tool>
      <Tool label="Italic" on={on.italic} run={run("toggleItalic")}><i className="font-serif text-[18px]">I</i></Tool>
      <Tool label="Link" on={on.link} run={() => setLinking(true)}><Icon name="link" /></Tool>
      <Tool label="Quote" on={on.blockquote} run={run("toggleBlockquote")}><Icon name="quote" /></Tool>
      <Tool label="List" on={on.bulletList} run={run("toggleBulletList")}><Icon name="bullets" /></Tool>
      <Tool label="Numbered list" on={on.orderedList} run={run("toggleOrderedList")}><Icon name="numbers" /></Tool>
      <span className="ml-auto flex">
        {on.picture && <Tool label="Remove picture" run={run("deleteNode", "picture")}><Icon name="trash" /></Tool>}
        <Tool label="Undo" disabled={!on.undo} run={run("undo")}><Icon name="undo" /></Tool>
        <Tool label="Redo" disabled={!on.redo} run={run("redo")}><Icon name="redo" /></Tool>
      </span>
    </div>
  );
}
