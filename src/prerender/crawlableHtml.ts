/**
 * Reduces rendered page markup to headings, text, lists, tables and links.
 * Input is React's own static markup, which is well formed and already escaped.
 */
const KEEP = new Set(["h1", "h2", "h3", "h4", "p", "ul", "ol", "li", "a", "table", "thead", "tbody", "tr", "th", "td", "strong"]);
const DROP_WITH_CHILDREN = new Set(["svg", "script", "style", "form", "select", "iframe", "noscript", "template", "textarea"]);
const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const TOKEN = /<\/?([a-zA-Z][a-zA-Z0-9-]*)((?:\s+[^\s=>/]+(?:="[^"]*")?)*)\s*(\/?)>|([^<]+)/g;

export const toCrawlableHtml = (markup: string) => {
  let out = "";
  const stack: { tag: string; dropped: boolean }[] = [];
  let dropDepth = 0;

  for (const match of markup.matchAll(TOKEN)) {
    const [token, rawTag, attrs = "", selfClosing, text] = match;
    if (text !== undefined) {
      if (!dropDepth) out += text;
      continue;
    }
    const tag = rawTag.toLowerCase();
    if (token.startsWith("</")) {
      const open = stack.pop();
      if (open?.dropped) dropDepth -= 1;
      else if (!dropDepth) out += KEEP.has(tag) ? `</${tag}>` : " ";
      continue;
    }
    if (VOID.has(tag) || selfClosing) continue;
    // Hidden decoration, such as the duplicated logo strips, is not page text.
    const dropped = DROP_WITH_CHILDREN.has(tag) || /\saria-hidden="true"/.test(attrs);
    stack.push({ tag, dropped });
    if (dropped) dropDepth += 1;
    if (dropDepth) continue;
    if (tag === "a") {
      const href = /\shref="([^"]*)"/.exec(attrs)?.[1] ?? "";
      out += href.startsWith("/") || href.startsWith("http") ? `<a href="${href}">` : "<a>";
    } else {
      out += KEEP.has(tag) ? `<${tag}>` : " ";
    }
  }

  out = out.replace(/\s+/g, " ");
  let previous = "";
  while (previous !== out) {
    previous = out;
    out = out.replace(/<(a|p|li|ul|ol|h[1-4]|strong)(?: href="[^"]*")?>\s*<\/\1>/g, "");
  }
  return out.trim();
};
