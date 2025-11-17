import { Client } from "@notionhq/client";

export const notion = new Client({
  auth: process.env.NOTION_KEY,
});

const databaseId = process.env.NOTION_PAGE_ID;

// Helper formatter
function formatPage(page) {
  return {
    id: page.id,
    title: page.properties.Title?.title?.[0]?.plain_text || "",
    slug:
      page.properties["Slug / URL"]?.rich_text?.[0]?.plain_text?.trim() ||
      page.id,
    date: page.properties["Publish Date"]?.date?.start || "",
    cover:
      page.properties["Image URL / Cover"]?.url ||
      page.cover?.external?.url ||
      page.cover?.file?.url ||
      null,
    content: page.properties.Content?.rich_text || [],

    // NEW — clean separation
    category: page.properties.Category?.select?.name || "",
    tags: page.properties.Tags?.multi_select?.map((t) => t.name) || [],
  };
}

// Fetch ALL blog posts
export async function getPosts() {
  const db = await notion.databases.query({
    database_id: databaseId,
    filter: {
      property: "Published",
      checkbox: { equals: true },
    },
    sorts: [
      {
        property: "Publish Date",
        direction: "descending",
      },
    ],
  });

  return db.results.map((page) => formatPage(page));
}

// Fetch one blog post
export async function getPost(slug) {
  const bySlug = await notion.databases.query({
    database_id: databaseId,
    filter: {
      property: "Slug / URL",
      rich_text: { equals: slug },
    },
  });

  if (bySlug.results.length > 0) {
    return formatPage(bySlug.results[0]);
  }

  // fallback if slug is page ID
  try {
    const fallback = await notion.pages.retrieve({ page_id: slug });
    return formatPage(fallback);
  } catch {
    return null;
  }
}
