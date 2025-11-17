"use client";
import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  async function subscribe() {
    setStatus("loading");
    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });

    if (res.ok) {
      setStatus("success");
      setName("");
      setEmail("");
    } else {
      setStatus("error");
    }
  }

  return (
    <footer className="w-full bg-gray-50 border-t mt-16 py-10 px-5">
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">

        {/* Mission Text */}
        <p className="text-lg font-medium leading-snug max-w-xs">
          Help you stop living on autopilot and start creating your dream life.
        </p>

        {/* Name + Email */}
        <div className="flex flex-col gap-3 w-full max-w-sm">
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-300 px-3 py-2 rounded-md focus:outline-none"
          />

          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 border border-gray-300 px-3 py-2 rounded-l-md focus:outline-none"
            />
            <button
              onClick={subscribe}
              className="bg-black text-white px-5 py-2 rounded-r-md"
            >
              Subscribe
            </button>
          </div>
        </div>

        {/* Status Message */}
        {status === "success" && (
          <p className="text-green-600 text-sm">You're subscribed! 🎉</p>
        )}
        {status === "error" && (
          <p className="text-red-600 text-sm">Something went wrong.</p>
        )}
        {status === "loading" && (
          <p className="text-gray-600 text-sm">Adding you...</p>
        )}

        {/* SOCIAL ICONS */}
        <div className="flex gap-6 mt-2">
          {/* Instagram */}
          <Link href="https://www.instagram.com/stela.trencheva/" target="_blank">
            <svg className="w-6 h-6 hover:opacity-70 transition" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7.75 2A5.75 5.75 0 0 0 2 7.75v8.5A5.75 5.75 0 0 0 7.75 22h8.5A5.75 5.75 0 0 0 22 16.25v-8.5A5.75 5.75 0 0 0 16.25 2h-8.5Zm0 1.5h8.5A4.25 4.25 0 0 1 20 7.75v8.5A4.25 4.25 0 0 1 16.25 20h-8.5A4.25 4.25 0 0 1 3.5 16.25v-8.5A4.25 4.25 0 0 1 7.75 3.5Zm8.75 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm-4.75 1.75A5.25 5.25 0 1 0 17 12.5a5.25 5.25 0 0 0-5.25-5.25Zm0 1.5a3.75 3.75 0 1 1 0 7.5 3.75 3.75 0 0 1 0-7.5Z" />
            </svg>
          </Link>

          {/* TikTok */}
          <Link href="https://www.tiktok.com/@stela.travels" target="_blank">
            <svg className="w-6 h-6 hover:opacity-70 transition" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 7.5a5.5 5.5 0 0 1-3.2-1V14a6 6 0 1 1-6-6 5.8 5.8 0 0 1 1 .08V10a3.5 3.5 0 1 0 2 3.17V2h3A5.5 5.5 0 0 0 20 7.5Z"/>
            </svg>
          </Link>
        </div>

        {/* Copyright */}
        <p className="text-xs text-gray-500 mt-4">
          © {new Date().getFullYear()} Dreamspace by Stela — All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
