import { Header } from "./_components/Header";
import { Sprite } from "./_components/Sprite";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-[848px] px-5 sm:px-6">
      <Header />
      <main className="py-16 sm:py-24">
        <Sprite name="cat" />
        <h1 className="mt-6 max-w-[16ch] text-[clamp(30px,5.4vw,46px)] font-semibold leading-[1.12] tracking-[-0.035em]">The cat knocked this page off the desk.</h1>
        <p className="mt-5 text-soft">Or the address has a typo.</p>
        <p className="mt-6"><a href="/" className="link">Back to the room</a></p>
      </main>
    </div>
  );
}
