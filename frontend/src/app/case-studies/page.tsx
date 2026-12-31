import type { Metadata } from "next";
import {
  GuideBody,
  GuideHero,
  GuideSection,
  Placeholder,
} from "@/components/guides/GuideChrome";

export const metadata: Metadata = {
  title: "Local Solar Case-Study Templates",
  description:
    "Placeholder case-study templates for a homeowner, farm, business, and new build. No customer names or invented results.",
};

const STUDIES = [
  { id: "homeowner", title: "Homeowner" },
  { id: "farm", title: "Farm" },
  { id: "business", title: "Business" },
  { id: "new-build", title: "New build" },
];

const FIELDS = [
  "Starting bill or load",
  "Design constraints",
  "Expected production",
  "Project timeline",
  "Post-install support",
];

export default function CaseStudiesPage() {
  return (
    <>
      <GuideHero
        kicker="// CASE STUDIES"
        title="Local case-study templates"
        lede="These are blank templates for Clint to fill from real projects. They do not name customers, and they do not invent bills, production, or timelines."
      />
      <GuideBody>
        {STUDIES.map((study) => (
          <GuideSection key={study.id} title={`${study.title} case study`}>
            <p className="text-sm text-muted-foreground">No customer name. Publish only after Clint approves the facts.</p>
            <dl className="space-y-3">
              {FIELDS.map((field) => (
                <div key={field} className="rounded-lg border border-dashed border-primary/40 bg-primary/5 p-4">
                  <dt className="font-heading font-bold text-foreground">{field}</dt>
                  <dd className="mt-1 text-sm">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary">Placeholder for Clint</span>
                    <span className="block mt-1">Add the confirmed {field.toLowerCase()} for this {study.title.toLowerCase()} project.</span>
                  </dd>
                </div>
              ))}
            </dl>
          </GuideSection>
        ))}
        <Placeholder label="When a real project is ready, replace one template at a time. Keep locations general unless the customer has agreed to be named." />
      </GuideBody>
    </>
  );
}
