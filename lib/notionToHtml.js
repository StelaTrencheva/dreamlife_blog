// Basic converter for Notion block types to HTML. Expand as needed.
export function blocksToHtml(blocks) {
  if (!blocks || !blocks.length) return "";

  let html = "";
  let inList = false;

  for (const block of blocks) {
    const { type } = block;
    if (type === "paragraph") {
      const txt = richTextToString(block.paragraph.rich_text);
      html += `<p>${escapeHtml(txt)}</p>\n`;
    } else if (type === "heading_1") {
      html += `<h1>${escapeHtml(richTextToString(block.heading_1.rich_text))}</h1>\n`;
    } else if (type === "heading_2") {
      html += `<h2>${escapeHtml(richTextToString(block.heading_2.rich_text))}</h2>\n`;
    } else if (type === "heading_3") {
      html += `<h3>${escapeHtml(richTextToString(block.heading_3.rich_text))}</h3>\n`;
    } else if (type === "bulleted_list_item") {
      if (!inList) { inList = true; html += "<ul>\n"; }
      html += `<li>${escapeHtml(richTextToString(block.bulleted_list_item.rich_text))}</li>\n`;
      // check next block - close list later
    } else if (type === "numbered_list_item") {
      if (!inList) { inList = true; html += "<ol>\n"; }
      html += `<li>${escapeHtml(richTextToString(block.numbered_list_item.rich_text))}</li>\n`;
    } else if (type === "image") {
      const url = block.image.type === "external" ? block.image.external.url : block.image.file.url;
      const alt = block.image.caption?.length ? escapeHtml(richTextToString(block.image.caption)) : "";
      html += `<figure><img src="${url}" alt="${alt}" /><figcaption>${alt}</figcaption></figure>\n`;
    } else {
      // fallback: include plain text if available
      const text = block.paragraph?.rich_text ? richTextToString(block.paragraph.rich_text) : "";
      if (text) html += `<p>${escapeHtml(text)}</p>\n`;
    }

    // handle list closing: if next block isn't a list
    // We'll check next iteration - simpler approach: after loop, replace unmatched open lists
  }

  // ensure lists are closed (simple)
  html = html.replace(/\<\/li\>\n(?!<\/ul>)/g, "</li>\n");
  // naive close: if any <ul> without </ul>, append closing
  if (html.includes("<ul>") && !html.includes("</ul>")) html += "</ul>\n";
  if (html.includes("<ol>") && !html.includes("</ol>")) html += "</ol>\n";

  return html;
}

function richTextToString(rich) {
  if (!rich || !rich.length) return "";
  return rich.map(r => r.plain_text ?? "").join("");
}

function escapeHtml(str) {
  if (!str) return "";
  return str.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}