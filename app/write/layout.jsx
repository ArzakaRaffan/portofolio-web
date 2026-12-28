import "../blog.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "Write", robots: { index: false, follow: false } };

export default function Layout({ children }) {
  return <main className="write">{children}</main>;
}
