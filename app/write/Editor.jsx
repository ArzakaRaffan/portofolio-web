"use client";
import { useEffect, useRef, useState } from "react";
import { remove, save } from "./actions";
import { PostBody } from "../_components/PostBody";

const WIDEST = 1600; // pixels, enough for a sharp picture on the page

/** Phone photos are huge. Drawing them again also drops the place they were taken. */
async function shrink(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, WIDEST / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const size = `w=${canvas.width}&h=${canvas.height}`;
  if (file.type === "image/gif") return { picture: file, size }; // would stop moving

  const ctx = canvas.getContext("2d");
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const encode = (type) => new Promise((done) => canvas.toBlob(done, type, 0.82));
  const webp = await encode("image/webp");
  if (webp.type === "image/webp") return { picture: webp, size };
  // Safari can not write WebP, and JPEG has no transparency
  ctx.globalCompositeOperation = "destination-over";
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  return { picture: await encode("image/jpeg"), size };
}

async function upload(file) {
  const { picture, size } = await shrink(file);
  const res = await fetch("/api/pictures", { method: "POST", headers: { "Content-Type": picture.type }, body: picture });
  if (!res.ok) throw new Error(res.status < 500 ? (await res.json()).error : "The picture did not arrive. Try again.");
  return `${(await res.json()).url}?${size}`;
}

export function Editor({ post }) {
  const [id, setId] = useState(post?.id);
  const [slug, setSlug] = useState(post?.slug);
  const [live, setLive] = useState(post?.live ?? false);
  const [title, setTitle] = useState(post?.title ?? "");
  const [body, setBody] = useState(post?.body ?? "");
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const text = useRef(null);
  const saved = useRef({ title, body });
  const backup = `post ${id ?? "new"}`;

  // What I type is also kept in this browser, in case the tab closes before I save
  useEffect(() => {
    const kept = JSON.parse(localStorage.getItem(backup));
    if (!kept) return;
    setTitle(kept.title);
    setBody(kept.body);
    setStatus("Brought back what you had not saved.");
  }, []);
  useEffect(() => {
    if (title !== saved.current.title || body !== saved.current.body) localStorage.setItem(backup, JSON.stringify({ title, body }));
  }, [title, body]);

  const store = async (visible) => {
    setBusy(true);
    setStatus("Saving...");
    try {
      const answer = await save({ id, title, body, live: visible });
      if (answer.error) return setStatus(answer.error);
      saved.current = { title, body };
      localStorage.removeItem(backup);
      if (!id) history.replaceState(null, "", `/write/edit?id=${answer.id}`);
      setId(answer.id);
      setSlug(answer.slug);
      setLive(visible);
      setStatus(visible ? "Everybody can read it now." : "Saved. Only you can see it.");
    } catch {
      setStatus("Could not save. The text is still in this browser, try again.");
    } finally {
      setBusy(false);
    }
  };

  // Puts something around the selected words, or in front of the line
  const wrap = (before, after = "") => {
    const { selectionStart: from, selectionEnd: to, value } = text.current;
    const start = after ? from : value.lastIndexOf("\n", from - 1) + 1;
    text.current.setRangeText(before + value.slice(start, to) + after, start, to, "end");
    if (after) text.current.setSelectionRange(start + before.length, to + before.length);
    text.current.focus();
    setBody(text.current.value);
  };

  const addPictures = async (files) => {
    const pictures = [...files].filter((file) => file.type.startsWith("image/"));
    if (!pictures.length) return;
    setBusy(true);
    try {
      for (const [i, picture] of pictures.entries()) {
        setStatus(`Uploading picture ${i + 1} of ${pictures.length}...`);
        const url = await upload(picture);
        const { selectionStart: at, value } = text.current;
        const space = !at || value.slice(0, at).endsWith("\n\n") ? "" : "\n\n";
        text.current.setRangeText(`${space}![](${url})\n\n`, at, text.current.selectionEnd, "end");
        setBody(text.current.value);
      }
      setStatus("Words between the square brackets become the caption.");
    } catch (error) {
      setStatus(error.message);
    } finally {
      setBusy(false);
    }
  };
  const take = (e, { files }) => {
    if (!files.length) return;
    e.preventDefault();
    addPictures(files);
  };

  return (
    <>
      <p className="mb-6 text-[14px]"><a href="/write" className="link">My posts</a></p>
      <textarea rows={1} value={title} onChange={(e) => setTitle(e.target.value.replace(/\n/g, ""))} maxLength={120} placeholder="Title" aria-label="Title" className="title-field" />
      <div className="tools" role="toolbar" aria-label="Formatting">
        <button type="button" aria-pressed={preview} onClick={() => setPreview(!preview)}>{preview ? "Back to writing" : "Preview"}</button>
        {!preview && (
          <>
            <label className="tool">Picture<input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { addPictures(e.target.files); e.target.value = ""; }} /></label>
            <button type="button" onClick={() => wrap("## ")}>Heading</button>
            <button type="button" onClick={() => wrap("**", "**")}>Bold</button>
            <button type="button" onClick={() => wrap("*", "*")}>Italic</button>
            <button type="button" onClick={() => wrap("[", "](https://)")}>Link</button>
            <button type="button" onClick={() => wrap("> ")}>Quote</button>
            <button type="button" onClick={() => wrap("- ")}>List</button>
          </>
        )}
      </div>
      {preview && <div className="min-h-[55vh] pt-6"><PostBody>{body}</PostBody></div>}
      {/* Stays on the page, so the cursor keeps its place */}
      <textarea ref={text} hidden={preview} value={body} onChange={(e) => setBody(e.target.value)} onPaste={(e) => take(e, e.clipboardData)} onDrop={(e) => take(e, e.dataTransfer)} placeholder="Write here. Pictures can be pasted or dropped in." aria-label="Text" className="body-field pt-6" />
      <div className="save">
        <button type="button" disabled={busy} onClick={() => store(true)} className="button main">{live ? "Update" : "Publish"}</button>
        <button type="button" disabled={busy} onClick={() => store(false)} className="button">{live ? "Unpublish" : "Save draft"}</button>
        {live && <a href={`/blog/${slug}`} className="link text-[15px]">Read it</a>}
        {id && <button type="button" disabled={busy} onClick={() => confirm("Delete this post for good?") && (localStorage.removeItem(backup), remove(id))} className="text-[15px] text-soft hover:underline">Delete</button>}
        <p role="status" className="w-full text-[14px] text-soft sm:ml-auto sm:w-auto">{status}</p>
      </div>
    </>
  );
}
