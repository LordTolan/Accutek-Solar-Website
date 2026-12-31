import type { Metadata } from "next";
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
  title: "Solar, Battery, and Generator Backup Comparison",
  description:
    "Compare solar, battery storage, and Kohler standby generators for homes, farms, and small businesses in Indiana and Illinois. No prices.",
};

export default function BackupComparisonPage() {
  return (
    <>
      <GuideHero
        kicker="// BACKUP POWER"
        title="Solar + Battery + Generator Backup Comparison"
        lede="Accutek Solar installs solar, battery storage, and Kohler standby generators, and does the electrical work that ties them together. The right backup plan depends on which loads must stay on, and for how long."
      />
      <GuideBody>
        <GuideSection title="What each piece does">
          <div className="space-y-4">
            <div>
              <h3 className="font-heading text-lg font-bold text-foreground">Solar alone</h3>
              <p>
                Grid-tied solar is built to shut off when the grid goes down, so line workers are not exposed to power coming back from the house. Solar alone is not backup power.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-foreground">Solar with a battery</h3>
              <p>
                A properly configured inverter and battery can keep selected circuits running in an outage. Runtime depends on the battery, the loads, and whether the sun can recharge it. This page does not publish a runtime figure.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-foreground">Standby generator</h3>
              <p>
                A Kohler standby generator can carry longer outages when fuel is available and the unit is maintained. Accutek is an authorized Kohler installer and also services Generac and Cummins equipment.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-foreground">Solar, battery, and generator together</h3>
              <p>
                Some homes, farms, and small businesses use solar and a battery for daily use and short outages, and a generator for longer storms. The design starts with a critical-load list: well pump, refrigeration, heat, medical equipment, livestock ventilation, or shop circuits.
              </p>
            </div>
          </div>
          <Placeholder label="Add Clint's confirmed comparison notes for a typical home, farm, and small business. Do not add prices, runtimes, or fuel-cost figures until those are measured or quoted for a real site." />
        </GuideSection>

        <GuideSection title="Questions that decide the plan">
          <ul className="list-disc pl-5 space-y-2">
            <li>Which loads must stay on in the first hour, and which can wait?</li>
            <li>Is natural gas, propane, or diesel available for a generator?</li>
            <li>Is there a safe place for a battery, indoors or outdoors, that matches the battery manual and local code?</li>
            <li>Does the electrical panel need an upgrade before backup equipment is added?</li>
          </ul>
        </GuideSection>

        <RelatedLinks
          links={[
            { href: "/services/battery-storage/", label: "Battery storage" },
            { href: "/services/standby-generators/", label: "Standby generators" },
            { href: "/guides/farm-agricultural-solar/", label: "Farm solar" },
          ]}
        />
        <LeadCta topic="backup-plan" />
        <SourceList
          sources={[
            {
              label: "U.S. Department of Energy, Solar and Resilience Basics",
              href: "https://www.energy.gov/cmei/systems/solar-and-resilience-basics",
            },
          ]}
        />
      </GuideBody>
    </>
  );
}
