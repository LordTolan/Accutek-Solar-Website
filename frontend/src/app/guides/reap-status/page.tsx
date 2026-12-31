import type { Metadata } from "next";
import {
  GuideBody,
  GuideHero,
  GuideSection,
  LeadCta,
  SourceList,
} from "@/components/guides/GuideChrome";

export const metadata: Metadata = {
  title: "REAP Status for Midwest Farms and Rural Businesses",
  description:
    "As of December 31, 2026, USDA is not accepting new REAP grant applications. Guaranteed loan applications may still be submitted. Dated status for Indiana and Illinois farms.",
};

export default function ReapStatusPage() {
  return (
    <>
      <GuideHero
        kicker="// USDA REAP · STATUS AS OF DECEMBER 31, 2026"
        title="REAP Status for Midwest Farms and Rural Businesses"
        lede="This page is dated on purpose. REAP rules and application windows change. Treat anything below as current only as of December 31, 2026, and confirm with USDA before you apply."
      />
      <GuideBody>
        <GuideSection title="Current status">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-foreground">New grants:</strong> USDA Rural Development says the agency is not accepting REAP grant applications at this time. The grants page lists the application window as closed and says a Notice of Funding Opportunity identifying the application period will publish.
            </li>
            <li>
              <strong className="text-foreground">Guaranteed loans:</strong> USDA says guaranteed loan applications may be submitted. The guaranteed-loan page lists that application window as open.
            </li>
            <li>
              <strong className="text-foreground">Why grants paused:</strong> A March 31, 2026 USDA stakeholder announcement said Rural Business-Cooperative Service intends to update the REAP regulations and will not make further grant awards until the new regulations are in effect. The same announcement said guaranteed loans will continue, and that a new Notice of Funding Opportunity will be published once the new regulations are effective.
            </li>
            <li>
              <strong className="text-foreground">Future window:</strong> USDA has said a future grant notice is expected after the updated rules take effect. No reopening date is published on the pages checked for this update.
            </li>
          </ul>
        </GuideSection>

        <GuideSection title="Who the program is for">
          <p>
            USDA describes REAP as guaranteed loan financing and grant funding for agricultural producers and rural small businesses for renewable energy systems or energy efficiency improvements. Agricultural producers are described as entities directly engaged in agricultural production with at least 50 percent of gross income from agricultural operations. Rural small businesses must be in eligible rural areas and meet the program&apos;s size and entity rules.
          </p>
          <p>
            Accutek Solar can help assemble technical project information. USDA and the lender decide eligibility and awards. This page is not a promise that a grant or loan will be approved.
          </p>
        </GuideSection>

        <GuideSection title="What to do now">
          <ul className="list-disc pl-5 space-y-2">
            <li>If a guaranteed loan may fit, contact the state Rural Development energy coordinator before preparing forms.</li>
            <li>If you were waiting on a grant, keep bills, load lists, and site information ready, and ask to be alerted when USDA publishes a new window.</li>
            <li>Do not describe a current project as grant-funded unless USDA has issued an award.</li>
          </ul>
        </GuideSection>

        <LeadCta
          topic="reap-alert"
          note="Use the quote form and note that you want a REAP status alert. You can also call (812) 878-7343 or email solarseth7@yahoo.com. Accutek will follow up when USDA posts a new grant window."
        />
        <SourceList
          sources={[
            {
              label: "USDA Rural Development, REAP guaranteed loans program page",
              href: "https://www.rd.usda.gov/programs-services/energy-programs/rural-energy-america-program-renewable-energy-systems-energy-efficiency-improvement-guaranteed-loans",
            },
            {
              label: "USDA Rural Development, REAP grants program page",
              href: "https://www.rd.usda.gov/programs-services/energy-programs/rural-energy-america-program-renewable-energy-systems-energy-efficiency-improvement-grants",
            },
            {
              label: "USDA stakeholder announcement, March 31, 2026",
              href: "https://www.rd.usda.gov/media/file/download/usda-rd-reap-sa-03312026.pdf",
            },
          ]}
        />
      </GuideBody>
    </>
  );
}
