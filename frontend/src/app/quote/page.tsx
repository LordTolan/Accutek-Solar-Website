import type { Metadata } from "next";
import QuotePageClient from "./QuotePageClient";

export const metadata: Metadata = {
  title: "Request a Free Quote",
  description:
    "Request a free Accutek Solar estimate for solar, batteries, generators, farm solar, commercial energy review, or new-construction planning in Indiana and Illinois.",
};

export default function QuotePage() {
  return <QuotePageClient />;
}
