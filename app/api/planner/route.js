// app/api/planner/route.js
import { notion } from "@/lib/notion";

export async function POST(req) {
  try {
    const { name, email } = await req.json();

    if (!name || !email) {
      return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    // Save to Notion
    await notion.pages.create({
      parent: { database_id: process.env.NOTION_SUBSCRIBERS_DB },
      properties: {
        Name: { title: [{ text: { content: name } }] },
        Email: { email: email },
      },
    });

    return Response.json({ success: true });
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
