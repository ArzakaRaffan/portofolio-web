import { useEffect, useState } from "react";
import { Out, track } from "./ui";
import { games, recentlyWatched, reviews, shelves, spotifyProfile, wallpapers, watched, watchingNow } from "@/lib/desktop";
import { playlists } from "@/lib/songs";

const picture = (cover) => `https://i.scdn.co/image/${cover}`;
const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
const lasts = (songs) => {
  const minutes = Math.round(songs.reduce((sum, { seconds }) => sum + seconds, 0) / 60);
  return minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} hr ${minutes % 60} min`;
};
const Bars = () => <span className="bars" aria-hidden="true"><i /><i /><i /></span>;

/** The first four different covers of a playlist. */
const Mosaic = ({ songs }) => (
  <span className="mosaic" aria-hidden="true">{[...new Set(songs.map(({ cover }) => cover))].slice(0, 4).map((cover) => <img key={cover} src={picture(cover)} alt="" />)}</span>
);

/** One playlist at a time. The row of the song I am playing is green. */
function Playlists({ playing }) {
  const [open, setOpen] = useState(0);
  const { kind, name, songs } = playlists[open];
  return (
    <>
      <ul className="mixes">
        {playlists.map((list, i) => <li key={list.name}><button type="button" aria-pressed={i === open} onClick={() => setOpen(i)}><Mosaic songs={list.songs} />{list.name}</button></li>)}
      </ul>
      <div key={name} className="mix">
        <Mosaic songs={songs} />
        <div><p>{kind}</p><h3>{name}</h3><p>{spotifyProfile.name}, {songs.length} songs, {lasts(songs)}</p></div>
      </div>
      <ol className="tracks">
        {songs.map(({ title, artist, id, cover, seconds }, i) => {
          const url = `https://open.spotify.com/track/${id}`;
          return (
            <li key={id} data-playing={url === playing || undefined}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                {url === playing ? <Bars /> : <span className="number">{i + 1}</span>}
                <img src={picture(cover)} alt="" loading="lazy" />
                <span className="name"><b>{title}</b>{artist}</span>
                <span>{clock(seconds)}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </>
  );
}

export function Spotify() {
  // undefined while loading, null when there is none
  const [song, setSong] = useState();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const ask = async () => {
      const res = await fetch("/api/now-playing");
      setFailed(!res.ok);
      if (res.ok) setSong((await res.json()).song);
    };
    ask();
    const timer = setInterval(ask, 20000);
    return () => clearInterval(timer);
  }, []);

  const message = failed ? "Spotify is not answering, try again later." : song === undefined ? "Asking Spotify..." : "Nothing playing right now.";
  return (
    <>
      <a href={spotifyProfile.url} target="_blank" rel="noopener noreferrer" className="profile">
        <img src={spotifyProfile.picture} alt="" />
        <span>Profile<b>{spotifyProfile.name}</b></span>
      </a>
      <p className="label">{song && !song.playing ? "Last played" : "Now playing"}{song?.playing && <Bars />}</p>
      {song ? (
        <div key={song.url} className="song">
          <a href={song.url} target="_blank" rel="noopener noreferrer" className={song.playing ? "sleeve on" : "sleeve"}>
            <img src={song.cover} alt={`Cover of ${song.title}`} />
            {song.playing && <span className="record" aria-hidden="true"><img src={song.cover} alt="" /></span>}
          </a>
          <div><h3>{song.title}</h3><p>{song.artist}</p><Out href={song.url} className="pill">Play on Spotify</Out></div>
        </div>
      ) : <p className="none" role="status">{message}</p>}
      <Playlists playing={song?.playing ? song.url : null} />
    </>
  );
}

const Poster = ({ title, year, poster, url, onRead }) => {
  const picture = <img src={`/assets/posters/${poster}.webp`} alt={`${title} (${year})`} />;
  return reviews[title]
    ? <button type="button" onClick={() => onRead(title)} {...track("Open review", title)}>{picture}</button>
    : <a href={url} target="_blank" rel="noopener noreferrer" title={`${title} (${year})`}>{picture}</a>;
};

const Cell = ({ title }) => {
  const i = watched.indexOf(title);
  return <i role="img" aria-label={title} title={title} style={{ backgroundPosition: `${(i % 12) / 11 * 100}% ${Math.floor(i / 12) / 3 * 100}%` }} />;
};

function Review({ title, onClose }) {
  const { stars, film, words } = reviews[title];
  return (
    <aside key={title} className="review" role="status">
      <Cell title={title} />
      <div>
        <h3>{title}</h3>
        <p className="stars" role="img" aria-label={`${stars} out of 5 stars`}>{"\u2605".repeat(stars)}{stars % 1 > 0 && "\u00bd"}</p>
        {words && <blockquote>{words}</blockquote>}
        <Out href={`https://letterboxd.com/arzakaraffan/film/${film}/`}>{words ? "On Letterboxd" : "Read it on Letterboxd"}</Out>
      </div>
      <button type="button" onClick={onClose} aria-label="Close the review"><svg viewBox="0 0 12 12"><path d="M2 2l8 8M10 2l-8 8" /></svg></button>
    </aside>
  );
}

export function Netflix() {
  const [read, setRead] = useState(null);
  return (
    <>
      <div className="shelf">
        <h3>Watching now</h3>
        <ul><li className="now"><Poster {...watchingNow} /></li></ul>
      </div>
      <div className="shelf">
        <h3>Recently watched</h3>
        <ul>{recentlyWatched.map((entry) => <li key={entry.title} className={entry.wide ? "wide" : "tall"}><Poster {...entry} /></li>)}</ul>
      </div>
      {shelves.map(({ heading, titles }) => (
        <div key={heading} className="shelf">
          <h3>{heading}</h3>
          <ul>{titles.map((entry) => <li key={entry.title}><Poster {...entry} onRead={setRead} /></li>)}</ul>
        </div>
      ))}
      <div className="shelf">
        <h3>Movies I have watched <span>The ones with a star have my review</span></h3>
        <ul className="watched">
          {watched.map((title) => (
            <li key={title}>{reviews[title] ? <button type="button" onClick={() => setRead(title)} {...track("Open review", title)}><Cell title={title} /></button> : <Cell title={title} />}</li>
          ))}
        </ul>
      </div>
      <p className="credit">Posters from <Out href="https://letterboxd.com/arzakaraffan/">Letterboxd</Out>, <Out href="https://www.tvmaze.com">TVmaze</Out> and <Out href="https://en.wikipedia.org">Wikipedia</Out></p>
      {read && <Review title={read} onClose={() => setRead(null)} />}
    </>
  );
}

/** Like the library in Steam: the games on the left, all covers or the page of one game on the right. */
export function Steam() {
  const [title, setTitle] = useState(null);
  const game = games.find((entry) => entry.title === title);

  return (
    <>
      <ul className="owned">
        {games.map((entry) => (
          <li key={entry.title}><button type="button" aria-pressed={entry === game} onClick={() => setTitle(entry.title)}><img src={`/assets/games/${entry.image}.webp`} alt="" />{entry.title}</button></li>
        ))}
      </ul>
      {game ? (
        <div key={title} className="game">
          <img src={`/assets/games/${game.image}-wide.webp`} alt="" />
          <button type="button" className="back" onClick={() => setTitle(null)}>All games</button>
          <h3>{game.title}</h3>
          <p>{game.studio}, {game.year}</p>
          <Out href={`https://store.steampowered.com/app/${game.app}/`} className="store" {...track("Open game", game.title)}>See it on Steam</Out>
        </div>
      ) : (
        <div className="library">
          <h3>All games <span>({games.length})</span></h3>
          <ul>
            {games.map((entry) => (
              <li key={entry.title}><button type="button" title={entry.title} onClick={() => setTitle(entry.title)}><img src={`/assets/games/${entry.image}.webp`} alt={entry.title} /></button></li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

export function Settings({ wallpaper, onWallpaper, onSleep }) {
  return (
    <>
      <h3>Wallpaper</h3>
      <ul className="papers">
        {Object.entries(wallpapers).map(([key, name]) => (
          <li key={key}><button type="button" aria-pressed={key === wallpaper} onClick={() => onWallpaper(key)}><i data-wallpaper={key} />{name}</button></li>
        ))}
      </ul>
      <h3>Screen saver</h3>
      <p>The cat takes over after two minutes without you.</p>
      <button type="button" className="preview" onClick={onSleep}>Try it now</button>
    </>
  );
}
