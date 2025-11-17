import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-12 flex flex-col items-center gap-8">
      {/* PHOTO */}
      <div className="w-40 h-40 relative rounded-full overflow-hidden shadow-md">
        <Image
          src="/me.png"
          alt="Stela Trencheva"
          fill
          className="object-cover"
        />
      </div>

      {/* HEADING */}
      <h1 className="text-3xl font-bold text-center">Hi, I&apos;m Stela ✨</h1>

      {/* STORY TEXT */}
      <div className="max-w-xl w-full space-y-6">
        <p className="text-gray-700 leading-relaxed text-lg text-left">
          I am a traveler, creator, and dream life builder.
          <br />
          <br />
          Just a year ago, I was following the “safe path” — I studied software
          engineering, got a stable job, and did everything I was supposed to do.
          <br />
          <br />
          But deep down, I knew I didn’t fit into the life everyone expected of
          me. I wanted more — freedom, creativity, meaning.
          <br />
          <br />
          So I decided to start over. I left the routine behind, packed my
          backpack, and began slow traveling through the world — building a life
          that finally feels like me.
          <br />
          <br />
          Through <strong>Dreamspace by Stela</strong>, I want to help you do the
          same — to create a life that feels free, aligned, and built on your own
          terms.
        </p>

        <p className="text-gray-700 leading-relaxed text-lg text-left">
          Whether you dream of traveling, changing your path, or simply feeling
          more inspired in your daily life — this space is for you.
          <br />
          <br />
          Because your dream life doesn’t just appear.
          <br />
          <strong>You build it — one brave decision at a time. 🤍</strong>
        </p>
      </div>

      {/* SOCIAL ICONS */}
      <div className="flex gap-6 mt-4 justify-center">
        <Link href="https://www.instagram.com/stela.trencheva/" target="_blank">
          <svg
            className="w-7 h-7 hover:opacity-70 transition"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M7.75 2A5.75 5.75 0 0 0 2 7.75v8.5A5.75 5.75 0 0 0 7.75 22h8.5A5.75 5.75 0 0 0 22 16.25v-8.5A5.75 5.75 0 0 0 16.25 2h-8.5Zm0 1.5h8.5A4.25 4.25 0 0 1 20 7.75v8.5A4.25 4.25 0 0 1 16.25 20h-8.5A4.25 4.25 0 0 1 3.5 16.25v-8.5A4.25 4.25 0 0 1 7.75 3.5Zm8.75 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm-4.75 1.75A5.25 5.25 0 1 0 17 12.5a5.25 5.25 0 0 0-5.25-5.25Zm0 1.5a3.75 3.75 0 1 1 0 7.5 3.75 3.75 0 0 1 0-7.5Z" />
          </svg>
        </Link>

        <Link href="https://www.tiktok.com/@stela.travels" target="_blank">
          <svg
            className="w-7 h-7 hover:opacity-70 transition"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M20 7.5a5.5 5.5 0 0 1-3.2-1V14a6 6 0 1 1-6-6 5.8 5.8 0 0 1 1 .08V10a3.5 3.5 0 1 0 2 3.17V2h3A5.5 5.5 0 0 0 20 7.5Z" />
          </svg>
        </Link>
      </div>

      {/* WORK TOGETHER */}
      <div className="max-w-xl w-full mt-16 space-y-4">
        <h2 className="text-2xl font-bold text-center">Let’s work together 🤍</h2>

        <p className="text-gray-700 leading-relaxed text-lg text-left">
          I create authentic, story-driven travel and lifestyle content designed
          to inspire and connect. Whether it’s UGC, storytelling, or creative
          visuals, my goal is to bring your brand’s message to life in a warm,
          real, and human way.
        </p>

        <p className="text-gray-700 leading-relaxed text-lg text-left">
          If you're looking for content that feels genuine, aesthetic, and aligned
          with modern travel culture — I’d love to create with you.
        </p>

        <p className="text-gray-700 leading-relaxed text-lg text-left">
          📩 <strong>Collaborations &amp; partnerships:</strong>
          <br />
          <a
            href="mailto:stela.trencheva@gmail.com"
            className="underline hover:opacity-70 transition"
            style={{ color: "inherit" }}
          >
            stela.trencheva@gmail.com
          </a>
        </p>

        <p className="text-gray-700 leading-relaxed text-lg text-left">
          📁 View my UGC portfolio:
          <a
            href="https://stelaugc.com"
            target="_blank"
            className="underline hover:opacity-70 transition ml-1"
            style={{ color: "inherit" }}
          >
            stelaugc.com
          </a>
        </p>
      </div>
    </div>
  );
}
