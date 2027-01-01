import type { Metadata } from "next";
import type { ReactNode } from "react";

import "katex/dist/katex.min.css";

export const metadata: Metadata = {
  title: "Daily Reading",
  description: "Daily notes on Data and AI articles, papers and repositories.",
  robots: { index: false, follow: false },
};

export default function DailyLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-16 pt-10">{children}</div>
  );
}
