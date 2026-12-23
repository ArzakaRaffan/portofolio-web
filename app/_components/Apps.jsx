import { useEffect, useState } from "react";
import { Out } from "./ui";
import { lastWatched, shelves, spotifyProfile } from "@/lib/desktop";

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
  return (
    <>
      <div className="shelf">
        <h3>Recently watched</h3>
        <a href={lastWatched.url} target="_blank" rel="noopener noreferrer" className="wide"><img src={`/assets/posters/${lastWatched.poster}.webp`} alt={`${lastWatched.title} (${lastWatched.year})`} /></a>
      </div>
      {shelves.map(({ heading, titles }) => (
        <div key={heading} className="shelf">
          <h3>{heading}</h3>
          <ul>
            {titles.map(({ title, year, poster, url }) => (
              <li key={title}><a href={url} target="_blank" rel="noopener noreferrer" title={`${title} (${year})`}><img src={`/assets/posters/${poster}.webp`} alt={`${title} (${year})`} /></a></li>
            ))}
          </ul>
        </div>
      ))}
      <p className="credit">Posters from <Out href="https://letterboxd.com/arzakaraffan/">Letterboxd</Out> and <Out href="https://www.tvmaze.com">TVmaze</Out></p>
    </>
  );
}
