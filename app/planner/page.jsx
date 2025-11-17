"use client";
import { useState } from "react";

export default function PlannerPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const email = form.get("email");

    const res = await fetch("/api/planner", {
      method: "POST",
      body: JSON.stringify({ name, email }),
    });

    const data = await res.json();

    if (data.error) {
      setError(data.error);
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);

    window.open("/dreamlife-planner.pdf", "_blank");
  }

  return (
    <div className="max-w-lg mx-auto px-5 py-16 text-center">
      <h1 className="text-3xl font-bold mb-4">
        Get Your Dream Life Planner ✨
      </h1>

      <p className="text-gray-700 leading-relaxed mb-8">
        Start building a life you truly want. Enter your name and email to
        instantly download your free planner.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-600">Name</label>
          <input
            type="text"
            name="name"
            required
            placeholder="Your name"
            className="border px-3 py-2 rounded-md focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-600">Email</label>
          <input
            type="email"
            name="email"
            required
            placeholder="you@email.com"
            className="border px-3 py-2 rounded-md focus:outline-none"
          />
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="bg-black text-white py-3 rounded-md hover:bg-gray-800 transition"
        >
          {loading ? "Sending..." : "Download Planner →"}
        </button>
      </form>

      {success && (
        <p className="text-green-600 mt-4 text-sm">
          Success! Your download is starting...
        </p>
      )}
    </div>
  );
}
