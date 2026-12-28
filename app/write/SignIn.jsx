"use client";
import { useFormState, useFormStatus } from "react-dom";
import { Sprite } from "../_components/Sprite";
import { Rooftop } from "./Rooftop";
import { enter } from "./actions";

const Submit = () => <button className="button main" disabled={useFormStatus().pending}>Sign in</button>;

export function SignIn() {
  const [error, action] = useFormState(enter, null);
  return (
    <>
      <Rooftop />
      <form action={action} className="sheet small gap-4">
        <Sprite name="typewriter" />
        <h1 className="text-[28px] font-semibold tracking-[-0.03em]">Time to write</h1>
        {/* Password managers want a name next to the password */}
        <input type="text" name="username" autoComplete="username" defaultValue="arzaka" hidden readOnly />
        <label className="flex flex-col gap-1.5 text-[14px] font-medium">Password<input type="password" name="password" required autoFocus autoComplete="current-password" className="field" /></label>
        <Submit />
        {error && <p role="alert">{error}</p>}
        <p className="text-[14px]"><a href="/" className="link">Back to the site</a></p>
      </form>
    </>
  );
}
