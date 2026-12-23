import { Out } from "./ui";
import { netflix, spotify } from "@/lib/desktop";

export function Spotify() {
  const { playing, profile } = spotify;
  return (
    <>
      <p className="label">Now playing</p>
      {playing ? (
        <div className="song">
          <img src={playing.cover} alt={`Cover of ${playing.title}`} />
          <div><h3>{playing.title}</h3><p>{playing.artist}</p><Out href={playing.url} className="pill">Play on Spotify</Out></div>
        </div>
      ) : <p className="none">Nothing playing right now.</p>}
      {profile && <Out href={profile} className="more">See my Spotify profile</Out>}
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
