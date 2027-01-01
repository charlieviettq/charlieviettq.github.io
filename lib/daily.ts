import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type DailyReport = {
  slug: string; // YYYY-MM-DD, optionally with a "-2" suffix
  title: string;
  excerpt: string;
  content: string;
};

const DAILY_DIR = path.join(process.cwd(), "content", "daily");

export function getDailySlugs(): string[] {
  if (!fs.existsSync(DAILY_DIR)) return [];
  return fs
    .readdirSync(DAILY_DIR)
    .filter((f) => /^\d{4}-\d{2}-\d{2}(-\d+)?\.md$/.test(f))
    .map((f) => f.replace(/\.md$/, ""))
    .sort()
    .reverse();
}

export function getDailyReport(slug: string): DailyReport {
  const raw = fs.readFileSync(path.join(DAILY_DIR, `${slug}.md`), "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: String(data.title ?? slug),
    excerpt: String(data.excerpt ?? ""),
    content,
  };
}
