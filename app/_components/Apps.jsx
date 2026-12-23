import { useEffect, useState } from "react";
import { Sprite } from "./Sprite";
import { Out, track } from "./ui";
import { projects } from "@/lib/data";
import { notes, recentlyWatched, shelves, spotifyProfile, watched } from "@/lib/desktop";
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
      <p className="label">{song && !song.playing ? "Last played" : "Now playing"}{song?.playing && !failed && <Bars />}</p>
      {song && !failed ? (
        <div key={song.url} className="song">
          <a href={song.url} target="_blank" rel="noopener noreferrer"><img src={song.cover} alt={`Cover of ${song.title}`} /></a>
          <div><h3>{song.title}</h3><p>{song.artist}</p><Out href={song.url} className="pill">Play on Spotify</Out></div>
        </div>
      ) : <p className="none" role="status">{message}</p>}
      <Playlists playing={song?.playing && !failed ? song.url : null} />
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

/** A folder with one icon per project. Opening one shows it in the same window. */
export function Projects() {
  const [title, setTitle] = useState(null);
  const project = projects.find((p) => p.title === title);

  if (!project) return (
    <ul className="files">
      {projects.map((p) => (
        <li key={p.title}><button type="button" onClick={() => setTitle(p.title)} {...track("Open project", p.title)}><Sprite name={p.figure} />{p.title}</button></li>
      ))}
    </ul>
  );
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <>
      <button type="button" className="up" onClick={() => setTitle(null)}>All projects</button>
      {project.video
        ? <video src={project.video} poster={project.img} autoPlay={!still} controls={still} muted loop playsInline aria-label={`${project.title} preview`} />
        : <img src={project.img} alt={`${project.title} screenshot`} />}
      <h3>{project.title}</h3>
      <p>{project.desc}</p>
      <p className="facts">{project.year}, {project.solo ? "solo project" : "team project"}, {project.stack}</p>
      <Out href={project.url} className="visit" {...track("Visit project", project.title)}>Visit {project.title}</Out>
    </>
  );
}

export function Notes() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <ul className="pages">
        {notes.map(({ heading }, i) => <li key={heading}><button type="button" aria-pressed={i === open} onClick={() => setOpen(i)}>{heading}</button></li>)}
      </ul>
      <div key={open} className="page">
        <h3>{notes[open].heading}</h3>
        {notes[open].lines.map((line) => <p key={line}>{line}</p>)}
      </div>
    </>
  );
}
