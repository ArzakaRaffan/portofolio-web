import { useEffect, useState } from "react";
import { Out } from "./ui";
import { netflix, spotifyProfile } from "@/lib/desktop";

export function Spotify() {
  // undefined while loading, null when nothing is on
  const [playing, setPlaying] = useState();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const ask = async () => {
      const res = await fetch("/api/now-playing");
      setFailed(!res.ok);
      if (res.ok) setPlaying((await res.json()).playing);
    };
    ask();
    const timer = setInterval(ask, 20000);
    return () => clearInterval(timer);
  }, []);

  const message = failed ? "Spotify is not answering, try again later." : playing === undefined ? "Asking Spotify..." : "Nothing playing right now.";
  return (
    <>
      <p className="label">Now playing</p>
      {playing && !failed ? (
        <div className="song">
          <a href={playing.url} target="_blank" rel="noopener noreferrer"><img src={playing.cover} alt={`Cover of ${playing.title}`} /></a>
          <div><h3>{playing.title}</h3><p>{playing.artist}</p><Out href={playing.url} className="pill">Play on Spotify</Out></div>
        </div>
      ) : <p className="none" role="status">{message}</p>}
      {spotifyProfile && <Out href={spotifyProfile} className="more">See my Spotify profile</Out>}
    </>
  );
}

export function Netflix() {
  return netflix.map(({ heading, titles }) => (
    <div key={heading} className="shelf">
      <h3>{heading}</h3>
      {titles.length ? (
        <ul>{titles.map(({ title, note }) => <li key={title}><b>{title}</b><span>{note}</span></li>)}</ul>
      ) : <p className="none">Nothing here yet.</p>}
    </div>
  ));
}
