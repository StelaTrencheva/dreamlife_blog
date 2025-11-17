import Link from "next/link";
import Image from "next/image";
import { getPosts } from "@/lib/notion";
import SortDropdown from "./SortDropdown";

export default async function BlogPage({ searchParams }) {
  // Unwrap Next.js promise-searchParams
  const params = await searchParams;

  const activeCategory = params.category || "all";
  const sortOrder = params.sort || "newest";

  // Fetch posts from Notion
  const posts = await getPosts();

  // Extract unique categories
  const categories = [
    ...new Set(posts.map((p) => p.category).filter(Boolean)),
  ];

  // Filter by category
  const filtered =
    activeCategory === "all"
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  // Sort posts
  const sorted = [...filtered].sort((a, b) => {
    const da = new Date(a.date);
    const db = new Date(b.date);
    return sortOrder === "oldest" ? da - db : db - da;
  });

  return (
    <div className="max-w-3xl mx-auto px-5 py-10">
      <h1 className="text-3xl font-bold mb-6 text-center">Blog ✨</h1>

      {/* CATEGORY FILTER */}
      <div className="flex flex-wrap gap-3 justify-center mb-8">
        <Link
          href={`/blog?category=all&sort=${sortOrder}`}
          className={`px-4 py-2 rounded-full text-sm border ${
            activeCategory === "all"
              ? "bg-black text-white"
              : "bg-white text-gray-700"
          }`}
        >
          All
        </Link>

        {categories.map((cat) => (
          <Link
            key={cat}
            href={`/blog?category=${encodeURIComponent(cat)}&sort=${sortOrder}`}
            className={`px-4 py-2 rounded-full text-sm border ${
              activeCategory === cat
                ? "bg-black text-white"
                : "bg-white text-gray-700"
            }`}
          >
            {cat}
          </Link>
        ))}
      </div>

      {/* SORTING DROPDOWN */}
      <div className="flex justify-end mb-8">
        <SortDropdown activeCategory={activeCategory} sortOrder={sortOrder} />
      </div>

      {/* BLOG CARDS */}
      <div className="flex flex-col gap-8">
        {sorted.length === 0 && (
          <p className="text-center text-gray-500">
            No posts match this category.
          </p>
        )}

        {sorted.map((post) => (
          <div
            key={post.slug}
            className="border rounded-xl p-5 shadow-sm hover:shadow-md transition bg-white"
          >
            {/* IMAGE */}
            {post.cover && (
              <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden">
                <Image
                  src={post.cover}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            {/* CATEGORY */}
            {post.category && (
              <p className="text-xs text-gray-500 font-medium mb-2">
                {post.category}
              </p>
            )}

            {/* TAGS */}
            {post.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {post.tags.map((tag) => (
                  <span
                    key={`${post.slug}-${tag}`}
                    className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* TITLE */}
            <h2 className="text-xl font-semibold mb-2">{post.title}</h2>

            {/* EXCERPT */}
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
              {post.content[0]?.plain_text?.slice(0, 140) || "No preview..."}…
            </p>

            {/* READ MORE BUTTON */}
            <Link
              href={`/blog/${post.slug}`}
              className="inline-block bg-black text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800 transition"
            >
              Read More →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
