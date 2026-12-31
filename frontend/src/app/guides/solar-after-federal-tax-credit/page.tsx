import type { Metadata } from "next";
import Link from "next/link";
import {
  GuideBody,
  GuideHero,
  GuideSection,
  LeadCta,
  Placeholder,
  RelatedLinks,
  SourceList,
} from "@/components/guides/GuideChrome";

export const metadata: Metadata = {
  title: "Solar in Indiana and Illinois After the Federal Tax Credit",
  description:
    "The IRS residential clean energy credit is unavailable for property placed in service after December 31, 2025. What Indiana and Illinois homeowners should review instead.",
};

export default function SolarAfterTaxCreditPage() {
  return (
    <>
      <GuideHero
        kicker="// HOMEOWNERS"
        title="Solar in Indiana and Illinois After the Federal Tax Credit"
        lede="The 30% federal residential clean energy credit is no longer available for home solar placed in service after December 31, 2025. A local decision now rests on the electric bill, the utility rules, financing, and whether backup power matters."
      />
      <GuideBody>
        <GuideSection title="What the IRS says">
          <p>
            The Internal Revenue Service states that the Residential Clean Energy Credit equals 30% of the costs of new, qualified clean energy property installed from 2022 through December 31, 2025. The credit is not available for any property placed in service after December 31, 2025.
          </p>
          <p>
            That credit, often called the 25D credit, covered qualifying home solar and, beginning in 2023, qualifying battery storage of at least 3 kilowatt-hours. Accutek Solar does not give tax advice. Ask a tax professional how a past installation, a carryforward, or a mixed home-and-business use applies to your return.
          </p>
        </GuideSection>

        <GuideSection title="What still shapes a 2027 decision here">
          <ul className="list-disc pl-5 space-y-2">
            <li>Your actual kilowatt-hour use and electric bill, not a generic system size.</li>
            <li>Your utility. Duke Energy Indiana, AES Indiana, Ameren Illinois, and rural electric cooperatives do not use one shared export-credit rule.</li>
            <li>Illinois programs such as Illinois Shines, which the Illinois Power Agency describes as a state incentive for on-site and community solar.</li>
            <li>Whether you need backup power. Grid-tied solar alone is designed to shut off in an outage unless it is paired with storage or another backup source.</li>
            <li>Financing. Terms depend on the lender and the household. This page does not quote rates or prices.</li>
          </ul>
          <Placeholder label="Add Clint's confirmed local payback range for a typical residential project after the federal credit ended. Do not publish a range until the bill, utility, and financing assumptions are written down." />
          <Placeholder label="Add current utility rates or bill examples only from a bill or tariff Clint has checked. Leave blank until then." />
          <Placeholder label="Add battery economics only after Clint confirms the comparison method. Do not invent savings or runtime hours." />
        </GuideSection>

        <GuideSection title="Business credits are a different rule">
          <p>
            Commercial, farm, nonprofit, school, and government projects may still look at the Clean Electricity Investment Credit. That is a business-side credit, not the homeowner credit. See{" "}
            <Link href="/guides/commercial-clean-energy-incentives-2027/" className="text-primary hover:underline">
              Commercial clean-energy incentives in 2027
            </Link>
            .
          </p>
        </GuideSection>

        <RelatedLinks
          links={[
            { href: "/utilities/", label: "Utility guides" },
            { href: "/guides/backup-power-comparison/", label: "Backup comparison" },
            { href: "/guides/winter-solar-production/", label: "Winter production" },
          ]}
        />
        <LeadCta topic="after-tax-credit" />
        <SourceList
          sources={[
            {
              label: "IRS, Residential Clean Energy Credit (page last reviewed November 23, 2026)",
              href: "https://www.irs.gov/credits-deductions/residential-clean-energy-credit",
            },
            {
              label: "Illinois Power Agency, Illinois Shines",
              href: "https://ipa.illinois.gov/renewable-resources/illinois-shines-info.html",
            },
          ]}
        />
      </GuideBody>
    </>
  );
}
