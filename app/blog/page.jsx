import { Header } from "../_components/Header";
import { PostList } from "../_components/PostList";
import { Sprite } from "../_components/Sprite";
import { published } from "@/lib/posts";

export const revalidate = 3600;
export const metadata = {
  title: "Blog, Arzaka Raffan",
  description: "Things I write when I am not building.",
  alternates: { canonical: "/blog" },
};

export default async function Blog() {
  const posts = await published();
  return (
    <div className="mx-auto w-full max-w-[848px] px-5 sm:px-6">
      <Header blog />
      <main className="pb-20 pt-8 sm:pt-12">
        <div className="flex items-end justify-between gap-5 border-b border-line pb-5">
          <h1 className="text-[clamp(34px,6vw,52px)] font-semibold leading-[1.08] tracking-[-0.035em]">Blog</h1>
          <Sprite name="typewriter" />
        </div>
        {posts.length ? <div className="mt-6"><PostList posts={posts} /></div> : <p className="py-6 text-soft">Nothing here yet. The typewriter is warming up.</p>}
      </main>
    </div>
  );
}
