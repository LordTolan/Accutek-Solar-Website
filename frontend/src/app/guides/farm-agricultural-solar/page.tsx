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
  title: "Farm & Agricultural Solar",
  description:
    "Farm solar planning for grain drying, livestock ventilation, irrigation, shops, three-phase service, barn roofs, ground mounts, batteries, and REAP readiness in Indiana and Illinois.",
};

const LOADS = [
  { title: "Grain drying", body: "Drying loads are seasonal and can be large. The review starts with when the dryers run and how the service is sized." },
  { title: "Livestock ventilation", body: "Fans and ventilation often run through hot weather and still matter in winter. Outage planning belongs in the same conversation." },
  { title: "Irrigation", body: "Pump size, hours, and whether the motor is single-phase or three-phase change the design." },
  { title: "Farm shops", body: "Welders, compressors, and shop tools can set the peak. A bill alone may not show that peak." },
  { title: "Refrigeration", body: "Cold storage is a critical load. Backup planning should say what must stay cold if the grid drops." },
];

export default function FarmSolarPage() {
  return (
    <>
      <GuideHero
        kicker="// FARMS"
        title="Farm & Agricultural Solar"
        lede="Accutek Solar designs farm systems around the loads that actually run the operation: grain handling, livestock buildings, irrigation, shops, and the electrical service behind them."
      />
      <GuideBody>
        <GuideSection title="Start with the loads, not the panel count">
          <p>
            A farm review looks at electric bills, major equipment, operating hours, and whether the site has roof area, barn structure, or open ground. Accutek already installs three-phase and split-phase commercial and agricultural systems, including grain drying, livestock barns, and shops.
          </p>
          <div className="space-y-4">
            {LOADS.map((load) => (
              <div key={load.title}>
                <h3 className="font-heading text-lg font-bold text-foreground">{load.title}</h3>
                <p>{load.body}</p>
              </div>
            ))}
          </div>
          <Placeholder label="Add Clint's confirmed farm load examples only from real Accutek projects, with no customer names. Until then, keep this page free of sample kilowatt or bill figures." />
        </GuideSection>

        <GuideSection title="Three-phase service">
          <p>
            Many farm and commercial sites use three-phase power. The design has to match the existing service, transformer, and utility interconnection path. We confirm that on site rather than assuming a residential split-phase layout.
          </p>
        </GuideSection>

        <GuideSection title="Barn roof or ground mount">
          <p>
            A barn roof can work when the structure, roof condition, and access are sound. A ground mount can fit when the roof is shaded, aging, or needed for other work, and when the farm has usable land. Accutek installs both. The assessment page covers the structural questions.
          </p>
          <p>
            <Link href="/guides/roof-barn-ground-mount-assessments/" className="text-primary hover:underline">
              Roof, barn, and ground-mount assessments
            </Link>
          </p>
        </GuideSection>

        <GuideSection title="Batteries and outage planning">
          <p>
            Solar panels alone do not keep a farm running in a grid outage. A battery can cover selected critical loads for a limited time. A standby generator can cover longer outages when fuel is available. Some farms use both. The right mix depends on which loads cannot wait.
          </p>
          <p>
            <Link href="/guides/backup-power-comparison/" className="text-primary hover:underline">
              Compare solar, battery, and generator backup
            </Link>
          </p>
        </GuideSection>

        <GuideSection title="REAP-readiness checklist">
          <p>
            As of December 31, 2026, USDA is not accepting new REAP grant applications. Guaranteed loan applications may still be submitted. Use this checklist to get ready for a future grant window, and read the dated status page before planning around a grant.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Confirm the applicant is an agricultural producer or an eligible rural small business.</li>
            <li>Gather recent electric bills and a list of major electrical loads.</li>
            <li>Note whether the project is a renewable energy system, an efficiency improvement, or both.</li>
            <li>Ask the state Rural Development energy coordinator what the current application rules require.</li>
            <li>Do not start construction on the assumption that a paused grant will be awarded.</li>
          </ul>
          <p>
            <Link href="/guides/reap-status/" className="text-primary hover:underline">
              Current REAP status
            </Link>
          </p>
        </GuideSection>

        <RelatedLinks
          links={[
            { href: "/service-area/vermilion-county-il/", label: "Vermilion County" },
            { href: "/service-area/vigo-county-in/", label: "Vigo County" },
            { href: "/service-area/edgar-county-il/", label: "Edgar County" },
            { href: "/guides/commercial-energy-review/", label: "Commercial review" },
          ]}
        />
        <LeadCta
          topic="farm-solar"
          note="Free farm-load screening covering electric bills, major equipment, roof or ground space, and REAP readiness. The brief describes this as a short screening conversation; Accutek will confirm the visit length when scheduling."
        />
        <SourceList
          sources={[
            {
              label: "USDA Rural Development, REAP guaranteed loans (grant applications not accepted; guaranteed loans may be submitted)",
              href: "https://www.rd.usda.gov/programs-services/energy-programs/rural-energy-america-program-renewable-energy-systems-energy-efficiency-improvement-guaranteed-loans",
            },
          ]}
        />
      </GuideBody>
    </>
  );
}
