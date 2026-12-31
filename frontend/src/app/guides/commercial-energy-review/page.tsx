import type { Metadata } from "next";
import {
  GuideBody,
  GuideHero,
  GuideSection,
  LeadCta,
  Placeholder,
} from "@/components/guides/GuideChrome";

export const metadata: Metadata = {
  title: "Commercial Energy Review",
  description:
    "Request a free Accutek Solar commercial energy review. Send electric bills for a preliminary solar, battery, and demand-charge conversation. No online price quote.",
};

export default function CommercialEnergyReviewPage() {
  return (
    <>
      <GuideHero
        kicker="// COMMERCIAL"
        title="Commercial Energy Review"
        lede="A useful commercial review starts with the electric bill and how the building actually runs. This page does not calculate a savings number online."
      />
      <GuideBody>
        <GuideSection title="What to send">
          <ul className="list-disc pl-5 space-y-2">
            <li>Recent electric bills, including any demand-charge detail.</li>
            <li>Interval data, if the utility provides it.</li>
            <li>Operating hours.</li>
            <li>Approximate roof or ground area, and any known shading.</li>
            <li>Loads that must stay on in an outage.</li>
          </ul>
          <Placeholder label="Add a sample bill checklist or intake questions Clint wants customers to answer. Do not add a savings estimate, demand-charge rate, or payback figure." />
        </GuideSection>
        <LeadCta topic="commercial-energy-review" />
      </GuideBody>
    </>
  );
}
