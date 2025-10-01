import { fetchAPI } from "@/lib/api";

export const revalidate = 60; // public cache

type StrapiList<T> = {
  data: T[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
};

export default async function Home() {
  const { data }: StrapiList<any> = await fetchAPI("/articles", {
    populate: "coverImage",
    sort: "publishedAt:desc",
    fields: "title,slug,excerpt,publishedAt",
    "pagination[page]": 1,
    "pagination[pageSize]": 10,
  });

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Son Haberler</h1>
      <ul className="grid md:grid-cols-2 gap-6">
        {data.map((item: any) => {
          const a = item.attributes;
          const imgUrl = a.coverImage?.data?.attributes?.url;
          return (
            <li key={item.id} className="border rounded-xl p-4 hover:shadow">
              {imgUrl && (
                // hızlı başlamak için <img>; sonra next/image + loader
                <img
                  src={imgUrl}
                  alt={a.title}
                  className="w-full h-40 object-cover rounded-lg mb-3"
                />
              )}
              <a href={`/news/${a.slug}`} className="text-lg font-semibold">
                {a.title}
              </a>
              <p className="text-sm opacity-80 mt-2">{a.excerpt}</p>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
