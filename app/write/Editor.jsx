"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import { Placeholder } from "@tiptap/extensions";
import StarterKit from "@tiptap/starter-kit";
import { DayNight } from "../_components/DayNight";
import { remove, save } from "./actions";
import { CoverPicker } from "./CoverPicker";
import { Picture } from "./picture";
import { PublishDialog } from "./PublishDialog";
import { Rooftop } from "./Rooftop";
import { Toolbar } from "./Toolbar";
import { upload } from "./upload";
import { hasMarkdown } from "@/lib/markdown";
import { read, wordsOf } from "@/lib/postText";

const EMPTY = '{"type":"doc","content":[{"type":"paragraph"}]}';
const EXTENSIONS = [
  StarterKit.configure({ heading: { levels: [2, 3] }, underline: false, link: { openOnClick: false, defaultProtocol: "https", HTMLAttributes: { class: "link" } } }),
  Picture,
  Placeholder.configure({ showOnlyCurrent: false, placeholder: ({ editor }) => (editor.isEmpty ? "Tell the story. Pictures can be pasted or dropped in." : "") }),
];

/** Looks like the page it becomes, because both use the styles of .post. */
export function Editor({ post }) {
  const [id, setId] = useState(post?.id);
  const [slug, setSlug] = useState(post?.slug);
  const [live, setLive] = useState(post?.live ?? false);
  const [title, setTitle] = useState(post?.title ?? "");
  const [body, setBody] = useState(post?.body ?? EMPTY);
  const [saved, setSaved] = useState({ title, body });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [publishing, setPublishing] = useState(false);
  const [writing, setWriting] = useState(false);
  const heading = useRef(null);
  const pause = useRef(null);
  const backup = `post ${id ?? "new"}`;
  const doc = read(body);
  const words = wordsOf(doc).split(" ").filter(Boolean).length;
  const changed = title !== saved.title || body !== saved.body;

  // The cat falls asleep again 8 seconds after the last key
  const keepAwake = () => {
    setWriting(true);
    clearTimeout(pause.current);
    pause.current = setTimeout(() => setWriting(false), 8000);
  };

  const editor = useEditor({
    extensions: EXTENSIONS,
    content: read(body),
    immediatelyRender: false,
    editorProps: {
      attributes: { class: "post", "aria-label": "Text" },
      handlePaste: (view, e) => take(e.clipboardData.files) || pasteMarkdown(e.clipboardData),
      handleDrop: (view, e, slice, moved) => !moved && take(e.dataTransfer.files, view.posAtCoords({ left: e.clientX, top: e.clientY })?.pos),
    },
    onUpdate: ({ editor: edited }) => { setBody((before) => JSON.stringify({ ...edited.getJSON(), cover: read(before).cover })); keepAwake(); },
    onCreate: ({ editor: created }) => {
      const kept = JSON.parse(localStorage.getItem(backup));
      if (!kept) return;
      setTitle(kept.title);
      setBody(kept.body);
      created.commands.setContent(read(kept.body));
      setMessage("Brought back what you had not saved.");
    },
  });

  // What I type is also kept in this browser, in case the tab closes before I save
  useEffect(() => {
    if (changed) localStorage.setItem(backup, JSON.stringify({ title, body }));
  }, [title, body]); // eslint-disable-line react-hooks/exhaustive-deps

  // The title grows with its lines
  useLayoutEffect(() => {
    heading.current.style.height = "auto";
    heading.current.style.height = `${heading.current.scrollHeight}px`;
  }, [title]);

  const store = async (visible) => {
    setBusy(true);
    setMessage("Saving...");
    try {
      const answer = await save({ id, title, body, live: visible });
      if (answer.error) { setMessage(answer.error); return false; }
      setSaved({ title, body });
      localStorage.removeItem(backup);
      if (!id) history.replaceState(null, "", `/write/edit?id=${answer.id}`);
      setId(answer.id);
      setSlug(answer.slug);
      setLive(visible);
      setMessage("");
      return true;
    } catch {
      setMessage("Could not save. The text is still in this browser, try again.");
      return false;
    } finally {
      setBusy(false);
    }
  };

  const addPictures = async (pictures, at) => {
    setBusy(true);
    try {
      if (at !== undefined) editor.commands.setTextSelection(at);
      for (const [i, picture] of pictures.entries()) {
        setMessage(`Uploading picture ${i + 1} of ${pictures.length}...`);
        const attrs = await upload(picture);
        editor.chain().focus().addPicture(attrs).run();
      }
      setMessage("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  };
  const setCover = (cover) => setBody((before) => JSON.stringify({ ...read(before), cover }));
  const addCover = async (photo) => {
    setBusy(true);
    setMessage("Uploading the cover...");
    try {
      setCover(await upload(photo));
      setMessage("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  };
  const take = (files, at) => {
    const pictures = [...files].filter((file) => file.type.startsWith("image/"));
    if (pictures.length) addPictures(pictures, at);
    return pictures.length > 0;
  };

  // Text without styles of its own, like from a notes app
  const pasteMarkdown = (clipboard) => {
    const text = clipboard.getData("text/plain").replace(/\r/g, "");
    return !clipboard.getData("text/html") && hasMarkdown(text) && editor.commands.insertContent(read(text).content);
  };

  const askToPublish = () => {
    if (title.trim()) { setMessage(""); setPublishing(true); }
    else { setMessage("Give it a title first."); heading.current.focus(); }
  };
  const state = live ? (changed ? "Published, with changes not online yet" : "Published") : changed ? "Not saved yet" : id ? "Draft saved" : "New post";

  return (
    <>
      <Rooftop writing={writing} />
      <div className="sheet tall">
        <div className="write-bar">
          <div className="flex items-center gap-2 py-2">
            <a href="/write" aria-label="My posts" title="My posts" className="back"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4l-6 6 6 6" /></svg></a>
            <p role="status" className="mr-auto min-w-0 text-[14px] leading-tight text-soft">{message || state}</p>
            {live
              ? <button type="button" disabled={busy || !changed} onClick={() => store(true)} className="button main">Update</button>
              : (
                <>
                  <button type="button" disabled={busy || !changed} onClick={() => store(false)} className="button">Save</button>
                  <button type="button" disabled={busy} onClick={askToPublish} className="button main">Publish</button>
                </>
              )}
          </div>
          {editor && <Toolbar editor={editor} onPictures={take} />}
        </div>

        <textarea ref={heading} rows={1} value={title} onChange={(e) => { setTitle(e.target.value.replace(/\n/g, "")); keepAwake(); }} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); editor.commands.setTextSelection(0); editor.view.focus(); } }} maxLength={120} placeholder="Title" aria-label="Title" className="title-field" />
        <CoverPicker cover={doc.cover} onPhoto={addCover} onPick={setCover} />
        <EditorContent editor={editor} className="page" />

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-3 text-[14px] text-soft">
          <span className="mr-auto">{words} {words === 1 ? "word" : "words"}</span>
          {live && <a href={`/blog/${slug}`} className="link">Read it</a>}
          {live && <button type="button" disabled={busy} onClick={() => confirm("Take this post offline? It stays here as a draft.") && store(false)} className="py-2 hover:underline">Unpublish</button>}
          {id && <button type="button" disabled={busy} onClick={() => confirm("Delete this post for good?") && (localStorage.removeItem(backup), remove(id))} className="py-2 hover:underline">Delete</button>}
          <span className="text-ink"><DayNight /></span>
        </div>
      </div>
      {publishing && <PublishDialog title={title} doc={doc} slug={slug} live={live} busy={busy} problem={message} onPublish={() => store(true)} onClose={() => setPublishing(false)} />}
    </>
  );
}
