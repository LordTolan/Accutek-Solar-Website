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
  title: "Roof, Barn, and Ground-Mount Solar Assessments",
  description:
    "How Accutek Solar assesses older roofs, barns, and commercial buildings for roof-mount or ground-mount solar in Indiana and Illinois.",
};

export default function AssessmentsPage() {
  return (
    <>
      <GuideHero
        kicker="// SITE ASSESSMENTS"
        title="Roof, Barn, and Ground-Mount Solar Assessments for Midwest Properties"
        lede="An older roof, a working barn, or a commercial building can still be a solar site. The assessment decides whether the structure, the shade, and the electrical service can support the array."
      />
      <GuideBody>
        <GuideSection title="What the visit covers">
          <ul className="list-disc pl-5 space-y-2">
            <li>Roof age, covering, and visible condition. A roof that is near the end of its life may need repair or replacement before a roof mount.</li>
            <li>Shade from trees, bins, neighboring buildings, and rooftop equipment.</li>
            <li>Barn and commercial structure: framing, spans, and whether the building was built for the added load.</li>
            <li>Ground-mount options when the roof is a poor fit. Accutek installs ground mounts as well as roof mounts.</li>
            <li>Electrical service size, panel condition, and whether the site is single-phase or three-phase.</li>
            <li>Access for installation, future service, and snow shedding.</li>
          </ul>
          <Placeholder label="Add any structural review standard or engineer requirement Clint wants named. Do not state a roof-age cutoff or load rating unless it comes from a cited code or a manufacturer document." />
        </GuideSection>

        <GuideSection title="When a ground mount is the better question">
          <p>
            Ground mounts avoid roof penetrations and can be set for tilt and orientation. They need usable land, a path for conduit, and a foundation that accounts for local soil and frost. They are often the practical choice for farms and larger rural lots.
          </p>
        </GuideSection>

        <RelatedLinks
          links={[
            { href: "/services/ground-mount-solar/", label: "Ground-mount arrays" },
            { href: "/guides/farm-agricultural-solar/", label: "Farm solar" },
            { href: "/guides/new-construction-solar-planning/", label: "New construction" },
          ]}
        />
        <LeadCta topic="farm-solar" note="If the property is a home or business rather than a farm, use the same quote form and say whether the question is a roof, a barn, or a ground mount." />
      </GuideBody>
    </>
  );
}
