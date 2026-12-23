import { useEffect, useState } from "react";
import { Out } from "./ui";
import { recentlyWatched, shelves, spotifyProfile, watched } from "@/lib/desktop";
import { topSongs } from "@/lib/songs";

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
      <Out href={spotifyProfile} className="more">See my Spotify profile</Out>
      <h3 className="top">My top songs of all time</h3>
      <ul className="covers">
        {topSongs.map(({ title, artist, id, cover }) => (
          <li key={id}>
            <a href={`https://open.spotify.com/track/${id}`} target="_blank" rel="noopener noreferrer" title={`${title}, ${artist}`}>
              <img src={`https://i.scdn.co/image/${cover}`} alt="" loading="lazy" />
              <b>{title}</b><span>{artist}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

const Poster = ({ title, year, poster, url }) => (
  <a href={url} target="_blank" rel="noopener noreferrer" title={`${title} (${year})`}><img src={`/assets/posters/${poster}.webp`} alt={`${title} (${year})`} /></a>
);

export function Netflix() {
  return (
    <>
      <div className="shelf">
        <h3>Recently watched</h3>
        <ul>{recentlyWatched.map((entry) => <li key={entry.title} className={entry.wide ? "wide" : "tall"}><Poster {...entry} /></li>)}</ul>
      </div>
      {shelves.map(({ heading, titles }) => (
        <div key={heading} className="shelf">
          <h3>{heading}</h3>
          <ul>{titles.map((entry) => <li key={entry.title}><Poster {...entry} /></li>)}</ul>
        </div>
      ))}
      <div className="shelf">
        <h3>Movies I have watched</h3>
        <ul className="watched">
          {watched.map((title, i) => <li key={title}><i role="img" aria-label={title} title={title} style={{ backgroundPosition: `${(i % 12) / 11 * 100}% ${Math.floor(i / 12) * 50}%` }} /></li>)}
        </ul>
      </div>
      <p className="credit">Posters from <Out href="https://letterboxd.com/arzakaraffan/">Letterboxd</Out>, <Out href="https://www.tvmaze.com">TVmaze</Out> and <Out href="https://en.wikipedia.org/wiki/Clayface_(film)">Wikipedia</Out></p>
    </>
  );
}
