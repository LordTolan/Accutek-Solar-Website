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
  title: "Solar Panels in Terre Haute and East-Central Illinois Winters",
  description:
    "What to expect from solar in Terre Haute and east-central Illinois winters: cold-weather performance, snow safety, monitoring alerts, and when to call for service.",
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function WinterSolarPage() {
  return (
    <>
      <GuideHero
        kicker="// WINTER FAQ"
        title="Solar Panels in Terre Haute and East-Central Illinois Winters: What Production to Expect"
        lede="Cold weather and short days are not the same problem. Panels can run more efficiently when they are cold, while snow, ice, and shorter daylight can cut output until the array clears."
      />
      <GuideBody>
        <GuideSection title="What the Department of Energy says">
          <p>
            The U.S. Department of Energy says photovoltaic modules operate more efficiently in colder weather, because temperatures above 77°F cause decreases in voltage. The same DOE page says ice and snow can limit power production, and that heavier snow or ice can warp or break a module or over-strain the racking.
          </p>
          <p>
            DOE also says most snow will melt quickly off a PV system or be blown off by wind. That is a general statement, not a promise for a specific roof, tilt, or storm in Vigo County or east-central Illinois.
          </p>
        </GuideSection>

        <GuideSection title="Monthly production expectations">
          <p>
            Winter production is lower mainly because days are shorter and the sun is lower, not because cold itself stops the panels. Accutek will not publish a monthly kilowatt-hour table until Clint fills in figures from monitored local systems or another confirmed source.
          </p>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left">
                <tr>
                  <th className="px-4 py-3 font-heading">Month</th>
                  <th className="px-4 py-3 font-heading">Expected production</th>
                </tr>
              </thead>
              <tbody>
                {MONTHS.map((month) => (
                  <tr key={month} className="border-t border-border">
                    <td className="px-4 py-3 text-foreground">{month}</td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs uppercase tracking-[0.12em] text-primary">
                        Placeholder for Clint
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Placeholder label="Fill each month with confirmed production from Accutek monitoring or another cited local source. Label the system size, location, and year. Do not use national averages as if they were Terre Haute results." />
        </GuideSection>

        <GuideSection title="Snow safety">
          <ul className="list-disc pl-5 space-y-2">
            <li>Stay off the roof. Snow, ice, and a sloped roof are a fall hazard.</li>
            <li>DOE says removal of accumulated snow or ice is not recommended. If a site does clear snow, DOE says to use softer tools such as brooms and brushes, not shovels, and not to step on the panels.</li>
            <li>Do not chip ice off the glass.</li>
            <li>Keep snow piles, plows, and roof rakes away from ground-mount arrays and conduit.</li>
            <li>After a heavy snow or ice event, look from the ground for broken glass, shifted modules, or hanging ice on wiring. Call if something looks wrong.</li>
          </ul>
        </GuideSection>

        <GuideSection title="Monitoring alerts">
          <p>
            Check the monitoring app after a storm and again once the snow should have cleared. A sudden drop on a clear day, an inverter fault, or a communication loss is a reason to call. A lower winter total on a short, cloudy day is not, by itself, a fault.
          </p>
          <Placeholder label="Add the monitoring platforms Accutek actually supports for customer alerts, and the exact message a customer should screenshot before calling." />
        </GuideSection>

        <GuideSection title="When to call">
          <ul className="list-disc pl-5 space-y-2">
            <li>Broken glass, a detached frame, or a module that looks warped.</li>
            <li>An inverter alarm that does not clear after the array is free of snow.</li>
            <li>Monitoring that stays offline after the home internet is working.</li>
            <li>Ice pulling on conduit or wiring.</li>
            <li>A generator or battery that did not carry the loads it is supposed to cover.</li>
          </ul>
          <p>Call Accutek Solar at (812) 878-7343. Do not climb onto the array to investigate.</p>
        </GuideSection>

        <RelatedLinks
          links={[
            { href: "/blog/before-the-next-big-snow-a-winter-checklist-for-your-solar-battery-and-generator-2026-10-05/", label: "Winter checklist article" },
            { href: "/guides/backup-power-comparison/", label: "Backup comparison" },
          ]}
        />
        <LeadCta topic="winter-output" />
        <SourceList
          sources={[
            {
              label: "U.S. Department of Energy, Solar Photovoltaic Hardening for Resilience – Winter Weather (last updated December 1, 2026)",
              href: "https://www.energy.gov/cmei/femp/solar-photovoltaic-hardening-resilience-winter-weather",
            },
          ]}
        />
      </GuideBody>
    </>
  );
}
