function pageUrl(raw) {
  const s = String(raw ?? "").trim();
  if (!/^https?:\/\/[^/]/i.test(s) || /[\s\\\u0000-\u001f]/.test(s)) return "";
  try {
    const u = new URL(s);
    if (u.username || u.password || s.includes("#") || u.href.length >= 2048) return "";
    return u.href;
  } catch {
    return "";
  }
}
function calculate(rows, shared = true) {
  const titles = new Map();
  const parsed = rows
    .split(/\r?\n/)
    .map((s, i) => ({ s: s.trim(), id: i + 1 }))
    .filter((row) => row.s)
    .map(({ s, id }) => {
      const parts = s.split("|").map((p) => p.trim()),
        [url, title = "", desc = ""] = parts;
      const key = title.toLowerCase().replace(/\s+/g, " ");
      const issues = [];
      if (parts.length !== 3) issues.push("expected 3 fields");
      if (!pageUrl(url)) issues.push("invalid URL");
      if (!title) issues.push("missing title");
      if (!desc) issues.push("missing description");
      if (key) titles.set(key, (titles.get(key) || 0) + 1);
      return { id, url, key, issues };
    });
  const lines = [];
  for (const row of parsed) {
    if (shared && titles.get(row.key) > 1) row.issues.push("shared title");
    if (row.issues.length)
      lines.push("Line " + row.id + " · " + row.url + "\n" + row.issues.join(", "));
  }
  const count = lines.length;
  return {
    count,
    metric: count + " to review",
    status: parsed.length
      ? count + " of " + parsed.length + " rows flagged"
      : "Enter at least one row.",
    text: parsed.length ? lines.join("\n\n") || "No issues in the selected checks." : "",
  };
}
if (typeof module !== "undefined") module.exports = { calculate };
