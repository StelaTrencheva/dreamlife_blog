export default function BlogCard({ post }) {
  return (
    <a
      href={`/blog/${post.slug}`}
      className="block rounded-lg border border-gray-200 overflow-hidden hover:bg-gray-50 transition"
    >
      {post.cover && (
        <img
          src={post.cover}
          alt={post.title}
          className="w-full h-48 object-cover"
        />
      )}

      <div className="p-4">
        <h2 className="text-xl font-semibold mb-2">{post.title}</h2>

        {post.description && (
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
            {post.description}
          </p>
        )}

        <p className="text-xs text-gray-400 mt-3">
          {new Date(post.date).toLocaleDateString()}
        </p>
      </div>
    </a>
  );
}
