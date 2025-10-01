import { fetchAPI } from "@/lib/api";
import { notFound } from "next/navigation";

export const revalidate = 300;

export default async function ArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const res = await fetchAPI<{ data: any[] }>("/articles", {
    filters: { slug: { $eq: params.slug } },
    populate: "coverImage,author,category,tags",
  });

  const item = res.data?.[0];
  if (!item) return notFound();

  const a = item.attributes;
  const imgUrl = a.coverImage?.data?.attributes?.url;

  return (
    <article className="max-w-3xl mx-auto p-6 prose prose-invert">
      <h1>{a.title}</h1>
      {imgUrl && (
        <img src={imgUrl} alt={a.title} className="w-full rounded-xl" />
      )}
      {a.content && <div dangerouslySetInnerHTML={{ __html: a.content }} />}
    </article>
  );
}
