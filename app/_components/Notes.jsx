import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NAME_MAX, PAPERS, WORDS_MAX } from "@/lib/notes";
import "../notes.css";

const REPLIES = {
  201: "Stuck! Everybody sees it once I have read it.",
  429: "That is enough notes for today. Come back tomorrow?",
  503: "The board is not answering. Try again in a bit.",
};

/** The cork board on my wall: write on the blank note, read the others. */
export default function Notes({ onClose }) {
  const dialog = useRef(null);
  const [notes, setNotes] = useState(null);
  const [failed, setFailed] = useState(false);
  const [paper, setPaper] = useState(PAPERS[0]);
  const [reply, setReply] = useState(null);
  const [sending, setSending] = useState(false);

  // Closed before it leaves the page, so the focus goes back to the board on the wall
  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  useEffect(() => {
    fetch("/api/notes").then((res) => (res.ok ? res.json() : Promise.reject())).then((data) => setNotes(data.notes), () => setFailed(true));
  }, []);

  const stick = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    const status = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ words: form.words.value, name: form.author.value, paper }),
    }).then(async (res) => {
      if (res.ok) {
        const { note } = await res.json();
        setNotes((others) => [note, ...(others ?? [])]);
        form.reset();
      }
      return res.status;
    }, () => 503);
    setReply(REPLIES[status] ?? REPLIES[503]);
    setSending(false);
  };

  return (
    <dialog ref={dialog} aria-label="Notes from visitors" className="cork" onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => e.target === dialog.current && onClose()}>
      <div className="corkboard">
        <header>
          <h2>Leave a note</h2>
          <button type="button" onClick={onClose}>Close</button>
        </header>
        <ul>
          <li>
            <form onSubmit={stick}>
              <div className={`note ${paper}`}>
                <textarea name="words" required maxLength={WORDS_MAX} aria-label="Your note" placeholder="Write something nice, or a bad joke." />
                <input name="author" maxLength={NAME_MAX} autoComplete="off" aria-label="Your name, if you like" placeholder="Your name, if you like" />
              </div>
              <div className="pens">
                {PAPERS.map((color) => <button key={color} type="button" className={color} aria-label={`${color} paper`} aria-pressed={color === paper} onClick={() => setPaper(color)} />)}
                <button type="submit" className="stick" disabled={sending}>Stick it</button>
              </div>
              <p role="status">{reply}</p>
            </form>
          </li>
          {notes?.map((note) => <li key={note.id} className={`note ${note.paper}`}><p>{note.words}</p>{note.name && <b>{note.name}</b>}</li>)}
          {notes?.length === 0 && <li className="hint">No notes yet. Yours could be the first.</li>}
          {failed && <li className="hint">The notes did not load. Try again in a bit.</li>}
        </ul>
      </div>
    </dialog>
  );
}
