import { COVERS, Cover } from "../_components/PostList";

const imageIn = (files) => [...files].find((file) => file.type.startsWith("image/"));

/** The cover of a post: a photo of mine or one of the drawn pictures. */
export function CoverPicker({ cover, onPhoto, onPick }) {
  const pick = (files) => imageIn(files) && onPhoto(imageIn(files));
  const photo = (label, style) => (
    <label className={style}>{label}<input type="file" accept="image/*" className="sr-only" onChange={(e) => { pick(e.target.files); e.target.value = ""; }} /></label>
  );
  return (
    <section aria-label="Cover" className="cover-slot" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files); }}>
      {cover !== undefined ? (
        <>
          <Cover cover={cover} sizes="(max-width: 760px) 100vw, 664px" />
          <div className="cover-tools">
            {photo(typeof cover === "number" ? "Use a photo" : "Change photo", "button")}
            <button type="button" onClick={() => onPick(undefined)} className="button">Remove cover</button>
          </div>
        </>
      ) : (
        <div className="cover-empty">
          {photo("Add a cover photo", "button")}
          <span className="text-[14px] text-soft">or pick a drawn one</span>
          <div className="cover-choices">
            {Array.from({ length: COVERS }, (_, i) => <button key={i} type="button" aria-label={`Drawn cover ${i + 1}`} onClick={() => onPick(i)}><Cover cover={i} /></button>)}
          </div>
        </div>
      )}
    </section>
  );
}
