import { notFound } from "next/navigation";
import { Header } from "../../_components/Header";
import { PostBody } from "../../_components/PostBody";
import { Cover, PostList } from "../../_components/PostList";
import { profile } from "@/lib/data";
import { published } from "@/lib/posts";
import { day, minutes, opening, photoOf } from "@/lib/postText";

export const revalidate = 3600;
export const generateStaticParams = async () => (await published()).map(({ slug }) => ({ slug }));

const find = async ({ slug }) => (await published()).find((post) => post.slug === slug) ?? notFound();

export async function generateMetadata({ params }) {
  const { slug, title, doc, published: date } = await find(params);
  const description = opening(doc, 160), picture = photoOf(doc);
  return {
    title: `${title}, ${profile.short}`,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: "article", title, description, publishedTime: new Date(date).toISOString(), ...(picture && { images: [{ url: picture.src, width: picture.width, height: picture.height }] }) },
  };
}

export default async function Post({ params }) {
  const { slug, title, doc, published: date } = await find(params);
  const others = (await published()).filter((post) => post.slug !== slug).slice(0, 2);
  return (
    <div className="mx-auto w-full max-w-[848px] px-5 sm:px-6">
      <Header blog />
      <main className="pb-20 pt-8 sm:pt-12">
        <article>
          <h1 className="max-w-[24ch] text-[clamp(30px,5.4vw,46px)] font-semibold leading-[1.12] tracking-[-0.035em]">{title}</h1>
          <p className="mb-9 mt-4 text-soft">{profile.short}, <time dateTime={new Date(date).toISOString()}>{day(date)}</time>, {minutes(doc)} min read</p>
          {doc.cover !== undefined && <div className="mb-9"><Cover cover={doc.cover} sizes="(max-width: 848px) 100vw, 800px" priority /></div>}
          <PostBody doc={doc} />
        </article>
        {others.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-4 text-[24px] font-semibold tracking-[-0.025em]">Keep reading</h2>
            <PostList posts={others} swipe />
          </section>
        )}
        <p className="mt-8"><a href="/blog" className="link">All posts</a></p>
      </main>
    </div>
  );
}
