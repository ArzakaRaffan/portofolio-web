import { useEffect, useRef, useState } from "react";
import { PostPrint } from "../_components/PostList";

/** Shows where a post will be before it goes online, and its address after. */
export function PublishDialog({ title, doc, slug, live, busy, problem, onPublish, onClose }) {
  const dialog = useRef(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => { dialog.current.showModal(); }, []);
  const copy = async () => {
    await navigator.clipboard.writeText(`${location.origin}/blog/${slug}`);
    setCopied(true);
  };

  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="publish-title" className="publish">
      <div className="skyline">
        <div className="scene rooftop"><i className="cat" /></div>
        <ul className="line"><li><PostPrint title={title} doc={doc} published={new Date()} /></li></ul>
      </div>
      <h2 id="publish-title" className="text-[22px] font-semibold tracking-[-0.025em]">{live ? "It is online" : "Ready to publish?"}</h2>
      <p className="mb-4 mt-1 text-[15px] text-soft">{live ? "Everybody can read it now." : "This is how it will hang on the front page and on the blog page."}</p>
      <div className="flex flex-wrap items-center gap-2.5">
        {live
          ? (
            <>
              <a href={`/blog/${slug}`} className="button main">Read it</a>
              <button type="button" onClick={copy} className="button">{copied ? "Copied" : "Copy link"}</button>
            </>
          )
          : <button type="button" disabled={busy} onClick={onPublish} className="button main">Publish now</button>}
        <button type="button" onClick={() => dialog.current.close()} className="button">{live ? "Close" : "Keep writing"}</button>
        {problem && <p role="status" className="w-full text-[14px] text-soft">{problem}</p>}
      </div>
    </dialog>
  );
}
