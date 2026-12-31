import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GuideHero } from "@/components/guides/GuideChrome";

export const metadata: Metadata = {
  title: "Solar Guides for Indiana and Illinois",
  description:
    "Plain-language Accutek Solar guides on the federal tax credit change, farm solar, REAP status, winter production, backup power, utilities, and commercial incentives.",
};

const GUIDES = [
  {
    href: "/guides/solar-after-federal-tax-credit/",
    title: "Solar in Indiana and Illinois After the Federal Tax Credit",
    blurb: "What changed for homeowners after December 31, 2025, and what still matters locally.",
  },
  {
    href: "/guides/farm-agricultural-solar/",
    title: "Farm & Agricultural Solar",
    blurb: "Grain drying, livestock, irrigation, shops, three-phase service, barns, and batteries.",
  },
  {
    href: "/guides/reap-status/",
    title: "REAP Status for Midwest Farms and Rural Businesses",
    blurb: "Dated USDA status: new grants paused, guaranteed loans continue.",
  },
  {
    href: "/guides/backup-power-comparison/",
    title: "Solar, Battery, and Generator Backup Comparison",
    blurb: "How solar, storage, and Kohler standby generators fit different outage priorities.",
  },
  {
    href: "/guides/winter-solar-production/",
    title: "Solar Panels in Terre Haute and East-Central Illinois Winters",
    blurb: "Snow safety, monitoring alerts, and when to call. Monthly production figures are placeholders.",
  },
  {
    href: "/guides/roof-barn-ground-mount-assessments/",
    title: "Roof, Barn, and Ground-Mount Solar Assessments",
    blurb: "What we look at on older roofs, barns, and commercial buildings.",
  },
  {
    href: "/guides/new-construction-solar-planning/",
    title: "New-Construction Electrical and Solar Planning",
    blurb: "Plan conduit, service size, EV charging, generator provisions, and battery location before rough-in.",
  },
  {
    href: "/guides/commercial-clean-energy-incentives-2027/",
    title: "Commercial Clean-Energy Incentives in 2027",
    blurb: "IRS Clean Electricity Investment Credit basics for businesses, with a tax-professional note.",
  },
  {
    href: "/guides/commercial-energy-review/",
    title: "Commercial Energy Review",
    blurb: "Send the electric bill for a free preliminary commercial review.",
  },
  {
    href: "/utilities/",
    title: "Utility Interconnection Guides",
    blurb: "General steps for Duke Energy Indiana, AES Indiana, Ameren Illinois, and rural co-ops.",
  },
  {
    href: "/case-studies/",
    title: "Local Case-Study Templates",
    blurb: "Placeholder pages for a home, farm, business, and new build. No customer names.",
  },
];

export default function GuidesIndexPage() {
  return (
    <>
      <GuideHero
        kicker="// GUIDES"
        title="Local solar questions, answered without invented numbers."
        lede="These pages cover the questions we hear most from homes, farms, and businesses in west-central Indiana and east-central Illinois. Where a local figure is not yet confirmed, the page says so."
      />
      <section className="container mx-auto container-px py-12 md:py-16 max-w-4xl">
        <ul className="divide-y divide-border border-y border-border">
          {GUIDES.map((guide) => (
            <li key={guide.href}>
              <Link href={guide.href} className="flex items-start justify-between gap-4 py-5 group">
                <span>
                  <span className="block font-heading text-xl font-extrabold group-hover:text-primary transition">
                    {guide.title}
                  </span>
                  <span className="mt-1 block text-sm text-foreground/70">{guide.blurb}</span>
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
