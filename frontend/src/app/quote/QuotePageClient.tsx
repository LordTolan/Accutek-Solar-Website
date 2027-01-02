"use client";

import { useEffect, useState } from "react";
import HCPLeadCapture from "@/components/HCPLeadCapture";
import { isLeadTopicId, LEAD_TOPICS, type LeadTopicId } from "@/lib/lead-topics";

const DEFAULT_HEADING = (
  <>
    Let&apos;s design a system that fits your site, <span className="text-primary">your bill, your budget.</span>
  </>
);
const DEFAULT_SUMMARY =
  "Fill out the form below and your request goes straight to Seth and the Accutek team.";

export default function QuotePageClient() {
  // Start with the default quote page so the static HTML includes the heading and form.
  // Topic labels are applied after load from ?topic=, without useSearchParams.
  const [topic, setTopic] = useState<LeadTopicId | undefined>(undefined);

  useEffect(() => {
    const rawTopic = new URLSearchParams(window.location.search).get("topic");
    if (isLeadTopicId(rawTopic)) setTopic(rawTopic);
  }, []);

  const topicMeta = topic ? LEAD_TOPICS[topic] : undefined;

  return (
    <section className="py-16 md:py-24" data-testid="quote-page">
      <div className="container mx-auto container-px max-w-3xl">
        <div className="text-[10px] uppercase tracking-[0.22em] font-mono text-primary mb-3">// FREE · NO PRESSURE · ~60 SECONDS</div>
        <h1 className="text-4xl md:text-6xl font-heading font-black text-balance">
          {topicMeta ? topicMeta.cta : DEFAULT_HEADING}
        </h1>
        <p className="mt-4 text-foreground/70 text-lg max-w-2xl">
          {topicMeta ? topicMeta.summary : DEFAULT_SUMMARY}
        </p>

        <div className="mt-12">
          <HCPLeadCapture topic={topic} topicLabel={topicMeta?.cta} />
        </div>
      </div>
    </section>
  );
}
