import { useState } from "react";

/** The window, the walls and the cat, seen from the page and from the chair. */
export function View({ children }) {
  const [startled, setStartled] = useState(false);
  return (
    <>
      <div className="glass" aria-hidden="true">
        <div className="outside"><i className="cloud" /><i className="cloud late" /><i className="train" /></div>
      </div>
      <i className="walls" role="img" aria-label="Pixel drawing of me at my desk, with a cat asleep on the windowsill and a train crossing Jakarta" />
      <i className={startled ? "cat startled" : "cat"} onAnimationEnd={(e) => e.animationName === "startle" && setStartled(false)} />
      {children}
      <button type="button" onClick={() => setStartled(true)} aria-label="Wake the cat" className="spot pet"><span>Cat</span></button>
    </>
  );
}
