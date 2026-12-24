import "../blog.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "Write", robots: { index: false, follow: false } };

export default function Layout({ children }) {
  return <main className="mx-auto w-full max-w-[848px] px-5 py-8 sm:px-6">{children}</main>;
}
