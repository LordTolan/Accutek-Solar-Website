import type { Metadata } from "next";
import Link from "next/link";
import {
  GuideBody,
  GuideHero,
  GuideSection,
  LeadCta,
  Placeholder,
  SourceList,
} from "@/components/guides/GuideChrome";

export const metadata: Metadata = {
  title: "Commercial Clean-Energy Incentives in 2027",
  description:
    "IRS Clean Electricity Investment Credit basics for businesses, nonprofits, schools, and government facilities. Consult a tax professional. Not the homeowner credit.",
};

export default function CommercialIncentivesPage() {
  return (
    <>
      <GuideHero
        kicker="// COMMERCIAL · 2027"
        title="Commercial Clean-Energy Incentives in 2027"
        lede="Business-side federal credits are not the same as the homeowner credit. This page summarizes what the IRS currently publishes. It is not tax advice."
      />
      <GuideBody>
        <GuideSection title="Clean Electricity Investment Credit">
          <p>
            The IRS says the Clean Electricity Investment Credit is available to taxpayers with a qualified facility and energy storage technology placed in service after December 31, 2024. The IRS describes it as a technology-neutral investment credit that replaces the Energy Investment Tax Credit once that credit phased out at the end of 2024.
          </p>
          <p>
            The IRS states that the base amount is 6 percent of the qualified investment. The credit can increase by up to five times, or up to 30 percent, for facilities that meet prevailing wage and registered apprenticeship requirements. The IRS also lists a 10-percentage-point increase for certain domestic content requirements, and a 10-percentage-point increase if the facility is located in an energy community.
          </p>
          <p>
            The IRS says the credit is eligible for direct payment or transfer, and that taxpayers cannot claim both the investment credit and the production credit for the same facility. Elective payment and transfer may be available to certain applicable entities, including tax-exempt organizations and government entities, with a pre-filing registration required.
          </p>
          <p>
            The IRS says the phase-out starts for the later of 2032 or when U.S. greenhouse gas emissions from electricity are 25 percent of 2022 emissions or lower.
          </p>
        </GuideSection>

        <GuideSection title="Consult your tax professional">
          <p>
            Whether a project qualifies, which bonus amounts apply, and how a nonprofit or public owner claims the credit are tax questions. Accutek Solar can provide project information. A qualified tax professional should confirm the credit before anyone treats it as part of a project budget.
          </p>
          <Placeholder label="Add any Indiana or Illinois commercial incentive Clint has confirmed from an official program page, with the as-of date. Do not add a credit percentage beyond the IRS figures above." />
        </GuideSection>

        <GuideSection title="Homeowners">
          <p>
            The residential clean energy credit is a separate rule. The IRS says that credit is not available for property placed in service after December 31, 2025. See{" "}
            <Link href="/guides/solar-after-federal-tax-credit/" className="text-primary hover:underline">
              Solar after the federal tax credit
            </Link>
            .
          </p>
        </GuideSection>

        <LeadCta topic="commercial-energy-review" />
        <SourceList
          sources={[
            {
              label: "IRS, Clean Electricity Investment Credit (page last reviewed December 15, 2026)",
              href: "https://www.irs.gov/credits-deductions/clean-electricity-investment-credit",
            },
            {
              label: "IRS, Residential Clean Energy Credit (page last reviewed November 23, 2026)",
              href: "https://www.irs.gov/credits-deductions/residential-clean-energy-credit",
            },
          ]}
        />
      </GuideBody>
    </>
  );
}
