import type { Metadata } from "next";
import Link from "next/link";

import { DailyReportBody } from "@/components/DailyReportBody";
import { getDailyReport, getDailySlugs } from "@/lib/daily";

export const dynamic = "error";
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getDailySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getDailyReport((await params).slug).title };
}

export default async function DailyReportPage({ params }: Props) {
  const report = getDailyReport((await params).slug);
  return (
    <article>
      <Link href="/daily/" className="text-sm font-semibold">
        ← Daily Reading
      </Link>
      <h1 className="mb-6 mt-3 text-2xl font-bold">{report.title}</h1>
      <DailyReportBody content={report.content} />
    </article>
  );
}
