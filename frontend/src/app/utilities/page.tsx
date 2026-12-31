import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GuideHero } from "@/components/guides/GuideChrome";
import { UTILITY_GUIDES } from "@/lib/utilities-data";

export const metadata: Metadata = {
  title: "Utility Interconnection Guides",
  description:
    "General solar interconnection steps for Duke Energy Indiana, AES Indiana, Ameren Illinois, and rural electric cooperatives. No invented rates or timelines.",
};

export default function UtilitiesIndexPage() {
  return (
    <>
      <GuideHero
        kicker="// UTILITIES"
        title="Will solar work with my utility?"
        lede="Interconnection rules depend on the utility named on the bill. These pages cover general steps only. They do not publish export-credit rates or promise a timeline."
      />
      <section className="container mx-auto container-px py-12 md:py-16 max-w-3xl">
        <ul className="divide-y divide-border border-y border-border">
          {UTILITY_GUIDES.map((guide) => (
            <li key={guide.slug}>
              <Link href={`/utilities/${guide.slug}/`} className="flex items-start justify-between gap-4 py-5 group">
                <span>
                  <span className="block font-heading text-xl font-extrabold group-hover:text-primary transition">
                    {guide.name}
                  </span>
                  <span className="mt-1 block text-sm text-foreground/70">{guide.description}</span>
                </span>
                <ArrowRight className="w-4 h-4 mt-2 shrink-0 text-primary" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
