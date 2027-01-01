import Link from "next/link";

import { getDailyReport, getDailySlugs } from "@/lib/daily";

export const dynamic = "error";

export default function DailyIndexPage() {
  const reports = getDailySlugs().map(getDailyReport);

  return (
    <section>
      <h1 className="mb-6 text-2xl font-bold">Daily Reading</h1>
      <div className="blog-publication-list">
        {reports.map((r) => (
          <article key={r.slug} className="blog-publication-row">
            <div className="blog-publication-meta">
              <time>{r.slug.slice(0, 10)}</time>
            </div>
            <div className="min-w-0">
              <Link href={`/daily/${r.slug}/`} className="blog-publication-title">
                {r.title}
              </Link>
              <p className="blog-publication-excerpt">{r.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
