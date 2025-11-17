"use client";

export default function SortDropdown({ activeCategory, sortOrder }) {
  return (
    <select
      defaultValue={sortOrder}
      className="border p-2 rounded-md text-sm"
      onChange={(e) => {
        window.location.href = `/blog?category=${activeCategory}&sort=${e.target.value}`;
      }}
    >
      <option value="newest">Newest first</option>
      <option value="oldest">Oldest first</option>
    </select>
  );
}
