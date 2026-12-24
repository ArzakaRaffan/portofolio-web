import { useEffect, useRef, useState } from "react";
import { Out } from "./ui";
import { experience, profile, projects, toolkit } from "@/lib/data";

const PROMPT = "visitor@meong ~ $";
const HELP = [
  ["whoami", "who lives here"], ["projects", "what I made"], ["work", "where I worked"], ["skills", "what I use"],
  ["contact", "how to reach me"], ["open", "start an app or visit a project"], ["clear", "wipe the screen"], ["exit", "stand up"],
];
// What the cat has to say about the usual tricks
const CAT = {
  sudo: "visitor is not in the sudoers file. The cat has been told.",
  cat: "The cat is asleep on the windowsill. Try again after lunch.",
  rm: "The cat is lying on your files. They cannot be moved.",
  vim: "The cat went in once. It took three days to get out.",
  meow: "Meow.",
};
const COMMANDS = ["help", "ls", ...HELP.map(([name]) => name), ...Object.keys(CAT)];

const Table = ({ rows }) => <dl>{rows.map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}</dl>;

export function Terminal({ apps, onOpen, onLeave }) {
  const [lines, setLines] = useState(() => [{ answer: <>Meong OS. Type a command, or tap one.{"\n"}{["whoami", "projects", "work", "contact", "help"].map(key)}</> }]);
  const [typed, setTyped] = useState("");
  const [back, setBack] = useState(0); // steps back in what was typed before
  const input = useRef(null);
  const targets = [...apps, ...projects.map(({ title }) => title)];

  // On a phone the keyboard would cover half of the screen right away
  useEffect(() => { if (matchMedia("(pointer: fine)").matches) input.current.focus({ preventScroll: true }); }, []);
  // The braces matter: Chrome returns a promise here, and React would take it for a cleanup function
  useEffect(() => { input.current.scrollIntoView({ block: "nearest" }); }, [lines]);

  const open = (wanted) => {
    const target = wanted && targets.find((name) => name.toLowerCase().startsWith(wanted));
    if (!target) return <>Open what? {targets.join(", ")}</>;
    if (apps.includes(target)) onOpen(target);
    else window.open(projects.find(({ title }) => title === target).url, "_blank", "noopener");
    return `Opening ${target}`;
  };

  const answer = (name, rest) => {
    if (CAT[name]) return CAT[name];
    switch (name) {
      case "help": return <Table rows={HELP.map(([command, use]) => [key(command), use])} />;
      case "ls": return targets.join("  ");
      case "whoami": return `${profile.name}. ${profile.role} in ${profile.city}.`;
      case "projects": return <Table rows={projects.map(({ title, year, stack, url }) => [<Out key={title} href={url}>{title}</Out>, `${year}, ${stack}`])} />;
      case "work": return <Table rows={experience.map(({ org, role, date }) => [org, `${role}, ${date}`])} />;
      case "skills": return <Table rows={toolkit} />;
      case "contact": return <Table rows={[["Email", <a key="email" href={`mailto:${profile.email}`} className="link">{profile.email}</a>], ...profile.socials.map(({ label, url }) => [label, <Out key={label} href={url}>{url.replace("https://", "")}</Out>])]} />;
      case "open": return open(rest);
      default: return `${name}: command not found. Try help.`;
    }
  };

  const run = (text) => {
    const [name, ...rest] = text.trim().toLowerCase().split(/\s+/);
    setTyped("");
    setBack(0);
    if (name === "exit") onLeave();
    else if (name === "clear") setLines([]);
    else {
      const line = { typed: text, answer: name && answer(name, rest.join(" ")) };
      setLines((before) => [...before, line]);
    }
  };

  // A function declaration, because the first line above already uses it
  function key(name) {
    return <button key={name} type="button" onClick={() => run(name)}>{name}</button>;
  }

  const press = (e) => {
    const past = lines.map((line) => line.typed).filter(Boolean);
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const steps = Math.min(Math.max(back + (e.key === "ArrowUp" ? 1 : -1), 0), past.length);
      setBack(steps);
      setTyped(steps ? past.at(-steps) : "");
    }
    // Finishes the word. With nothing to finish, Tab moves on as usual.
    if (e.key === "Tab" && !e.shiftKey && typed) {
      const opening = typed.toLowerCase().startsWith("open ");
      const start = opening ? typed.slice(5).toLowerCase() : typed.toLowerCase();
      const word = (opening ? targets : COMMANDS).find((name) => name.toLowerCase().startsWith(start) && name.length > start.length);
      if (!word) return;
      e.preventDefault();
      setTyped(opening ? `open ${word.toLowerCase()}` : word);
    }
  };

  return (
    <div className="shell" onClick={(e) => { if (!e.target.closest("a, button") && !getSelection().toString()) input.current.focus(); }}>
      <div role="log">
        {lines.map((line, i) => (
          <div key={i}>
            {line.typed !== undefined && <p><span className="prompt">{PROMPT}</span> {line.typed}</p>}
            <div className="answer">{line.answer}</div>
          </div>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); run(typed); }}>
        <label htmlFor="command" className="prompt">{PROMPT}</label>
        <input ref={input} id="command" value={typed} onChange={(e) => setTyped(e.target.value)} onKeyDown={press} autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} />
      </form>
    </div>
  );
}
