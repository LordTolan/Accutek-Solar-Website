import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  GuideBody,
  GuideHero,
  GuideSection,
  LeadCta,
  Placeholder,
  RelatedLinks,
  SourceList,
} from "@/components/guides/GuideChrome";
import { UTILITY_GUIDES, getUtilityGuide } from "@/lib/utilities-data";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return UTILITY_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getUtilityGuide(slug);
  if (!guide) return { title: "Utility Guide Not Found" };
  return { title: guide.title, description: guide.description };
}

export default async function UtilityGuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getUtilityGuide(slug);
  if (!guide) notFound();

  return (
    <>
      <GuideHero kicker="// UTILITY GUIDE" title={guide.title} lede={guide.lede} />
      <GuideBody>
        <GuideSection title="General steps">
          <ol className="list-decimal pl-5 space-y-2">
            {guide.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </GuideSection>
        <GuideSection title="What this page does not decide">
          <ul className="list-disc pl-5 space-y-2">
            {guide.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <Placeholder label={`Add the current ${guide.name} export-credit or billing rule only after Clint copies it from the utility tariff, with the tariff date. Do not publish a rate from memory.`} />
          <Placeholder label={`Add a realistic ${guide.name} interconnection timeline only from the utility's current published process or a recent Accutek project log. Do not invent a number of weeks.`} />
        </GuideSection>
        <RelatedLinks
          links={[
            { href: "/utilities/", label: "All utility guides" },
            { href: "/guides/solar-after-federal-tax-credit/", label: "After the federal tax credit" },
          ]}
        />
        <LeadCta topic="commercial-energy-review" note="Tell us the utility on the bill. Residential customers can use the same quote form." />
        <SourceList sources={guide.sources} />
      </GuideBody>
    </>
  );
}
