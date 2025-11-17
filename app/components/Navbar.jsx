"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full px-5 py-4 border-b bg-white sticky top-0 z-50">
      <div className="max-w-3xl mx-auto flex items-center justify-between">
        <Link href="/">
          <Image
            src="/logo_no_background.png"
            alt="Dreamspace Logo"
            width={200}
            height={40}
            className="full"
          />
        </Link>

        {/* BURGER */}
        <button className="text-3xl md:hidden" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-6 text-sm">
          <Link href="/">Home</Link>
          <Link href="/blog">Blogs</Link>
          <Link href="/planner">Free Dream Life Planner</Link>
          <Link href="/about">About Me</Link>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden mt-4 flex flex-col gap-4 text-sm pb-4">
          <Link href="/" onClick={() => setOpen(false)}>
            Home
          </Link>
          <Link href="/blog" onClick={() => setOpen(false)}>
            Blogs
          </Link>
          <Link href="/planner" onClick={() => setOpen(false)}>
            Free Dream Life Planner
          </Link>
          <Link href="/about" onClick={() => setOpen(false)}>
            About Me
          </Link>
        </div>
      )}
    </nav>
  );
}
