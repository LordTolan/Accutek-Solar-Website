import type { Metadata } from "next";
import {
  GuideBody,
  GuideHero,
  GuideSection,
  LeadCta,
  Placeholder,
  RelatedLinks,
} from "@/components/guides/GuideChrome";

export const metadata: Metadata = {
  title: "New-Construction Electrical and Solar Planning",
  description:
    "Plan solar, conduit, service size, EV charging, generator provisions, battery location, and inspections before a new Indiana or Illinois building is closed in.",
};

export default function NewConstructionPage() {
  return (
    <>
      <GuideHero
        kicker="// NEW CONSTRUCTION"
        title="New-Construction Electrical and Solar Planning Guide"
        lede="The cheapest time to make a building solar-ready is before the walls and roof are closed. Accutek already does new-construction electrical work. This guide is the solar side of that same conversation."
      />
      <GuideBody>
        <GuideSection title="Decide these before rough-in">
          <ul className="list-disc pl-5 space-y-2">
            <li>Where the array will sit: roof plane, ground mount, or a later phase.</li>
            <li>Conduit paths from the array location to the inverter and electrical panel, while those routes are still open.</li>
            <li>Electrical service size, including future EV charging, a shop, or farm loads.</li>
            <li>A location for a battery that matches the equipment manual, ventilation, and local code.</li>
            <li>Generator pad, fuel, and transfer-switch location if backup power is planned.</li>
            <li>Inspection sequence with the local building department and the utility.</li>
          </ul>
          <Placeholder label="Add Clint's preferred solar-ready checklist items for local builders, such as reserved panel space or a marked conduit stub. Leave blank until he confirms the standard he wants published." />
        </GuideSection>

        <GuideSection title="Who this is for">
          <p>
            Homeowners, builders, and developers in west-central Indiana and east-central Illinois. The useful meeting is before framing, roofing, or electrical rough-in, not after drywall.
          </p>
        </GuideSection>

        <RelatedLinks
          links={[
            { href: "/services/electrical-install-repair/", label: "Electrical installation" },
            { href: "/services/ev-chargers/", label: "EV chargers" },
            { href: "/guides/backup-power-comparison/", label: "Backup comparison" },
          ]}
        />
        <LeadCta topic="new-construction" />
      </GuideBody>
    </>
  );
}
