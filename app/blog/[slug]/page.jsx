import { getPost } from "@/lib/notion";
import Image from "next/image";

import Link from "next/link";

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return <p className="text-center py-20">Post not found.</p>;
  }

  return (
    <div className="max-w-3xl mx-auto px-5 py-10">
      <Link href="/blog" className="text-sm underline hover:opacity-70">
        ← Back to all posts
      </Link>

      {/* COVER */}
      {post.cover && (
        <div className="relative w-full h-64 rounded-md overflow-hidden mt-4 mb-8">
          <Image src={post.cover} alt={post.title} fill className="object-cover" />
        </div>
      )}

      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>

      {/* CATEGORY + TAGS */}
      <p className="text-gray-500 text-sm mb-4">{post.category}</p>

      <div className="flex flex-wrap gap-2 mb-8">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600"
          >
            {tag}
          </span>
        ))}
      </div>

      <p className="text-gray-500 text-sm mb-8">
        {new Date(post.date).toLocaleDateString()}
      </p>

      {/* CONTENT */}
      <article className="prose prose-neutral max-w-none">
        {post.content.map((block, i) => (
          <p key={i} className="leading-relaxed text-gray-800 mb-4">
            {block.plain_text}
          </p>
        ))}
      </article>
    </div>
  );
}
