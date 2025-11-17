import Image from "next/image";
import Link from "next/link";
import { getPosts } from "@/lib/notion";

export default async function Home() {
  const posts = await getPosts();
  const latest = posts.slice(0, 3);

  return (
    <div>

      {/* HERO FULL-WIDTH */}
      <div className="relative w-full h-72 md:h-96 mb-12 shadow-md">
        <Image
          src="/hero.png"
          alt="Dreamspace by Stela"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* EVERYTHING ELSE CENTERED */}
      <div className="max-w-3xl mx-auto px-5 py-10">

        {/* INTRO TEXT */}
        <section className="text-center mb-16">
          <h1 className="text-3xl font-bold mb-4">Welcome to Dreamspace ✨</h1>

          <p className="text-gray-700 leading-relaxed text-lg max-w-xl mx-auto">
            This is your corner of the internet to slow down, reflect, and start
            building a life that feels intentional, aligned, and free.
            <br /><br />
            I share stories, tools, and inspiration to help you stop living on
            autopilot and start creating the life you actually want — one mindful
            decision at a time.
          </p>
        </section>

        {/* FREE PLANNER CTA */}
        <section className="text-center mb-20">
          <h2 className="text-2xl font-semibold mb-4">
            Start your transformation
          </h2>

          <p className="text-gray-600 mb-6 leading-relaxed max-w-md mx-auto">
            Download my free Dream Life Planner and take the first step toward
            clarity, intention, and a life you design — not one you settle into.
          </p>

          <Link
            href="/planner"
            className="inline-block bg-black text-white px-6 py-3 rounded-md text-sm hover:bg-gray-800 transition"
          >
            Get Your Free Planner →
          </Link>
        </section>

        {/* LATEST BLOGS */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6 text-center">Latest Posts</h2>

          <div className="flex flex-col gap-8">
            {latest.map((post) => (
              <div
                key={post.slug}
                className="border rounded-xl p-5 shadow-sm hover:shadow-md transition bg-white"
              >
                {/* Cover Image */}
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

                {/* Title */}
                <h3 className="text-xl font-semibold mb-2">{post.title}</h3>

                {/* Excerpt */}
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {post.content[0]?.plain_text?.slice(0, 130)}…
                </p>

                {/* Button */}
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-block text-sm font-medium underline hover:opacity-70"
                >
                  Read More →
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/blog"
              className="inline-block text-sm underline text-gray-700 hover:text-black transition"
            >
              View all posts →
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
