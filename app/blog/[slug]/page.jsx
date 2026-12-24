import { notFound } from "next/navigation";
import { Header } from "../../_components/Header";
import { PostBody } from "../../_components/PostBody";
import { profile } from "@/lib/data";
import { published } from "@/lib/posts";
import { day, firstPicture, minutes, opening } from "@/lib/postText";

export const revalidate = 3600;
export const generateStaticParams = async () => (await published()).map(({ slug }) => ({ slug }));

const find = async ({ slug }) => (await published()).find((post) => post.slug === slug) ?? notFound();

export async function generateMetadata({ params }) {
  const { slug, title, body, published: date } = await find(params);
  const description = opening(body, 160), picture = firstPicture(body);
  return {
    title: `${title}, ${profile.short}`,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: "article", title, description, publishedTime: new Date(date).toISOString(), ...(picture && { images: [picture] }) },
  };
}

export default async function Post({ params }) {
  const { title, body, published: date } = await find(params);
  return (
    <div className="mx-auto w-full max-w-[848px] px-5 sm:px-6">
      <Header blog />
      <main className="pb-20 pt-8 sm:pt-12">
        <article>
          <h1 className="max-w-[24ch] text-[clamp(30px,5.4vw,46px)] font-semibold leading-[1.12] tracking-[-0.035em]">{title}</h1>
          <p className="mb-9 mt-4 text-soft">{profile.short}, <time dateTime={new Date(date).toISOString()}>{day(date)}</time>, {minutes(body)} min read</p>
          <PostBody>{body}</PostBody>
        </article>
        <p className="mt-14 border-t border-line pt-6"><a href="/blog" className="link">All posts</a></p>
      </main>
    </div>
  );
}
