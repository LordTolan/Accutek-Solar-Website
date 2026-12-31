"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import HCPLeadCapture from "@/components/HCPLeadCapture";
import { isLeadTopicId, LEAD_TOPICS } from "@/lib/lead-topics";

function QuotePageInner() {
  const searchParams = useSearchParams();
  const rawTopic = searchParams.get("topic");
  const topic = isLeadTopicId(rawTopic) ? rawTopic : undefined;
  const topicMeta = topic ? LEAD_TOPICS[topic] : undefined;

  return (
    <section className="py-16 md:py-24" data-testid="quote-page">
      <div className="container mx-auto container-px max-w-3xl">
        <div className="text-[10px] uppercase tracking-[0.22em] font-mono text-primary mb-3">// FREE · NO PRESSURE · ~60 SECONDS</div>
        <h1 className="text-4xl md:text-6xl font-heading font-black text-balance">
          {topicMeta ? topicMeta.cta : (
            <>
              Let&apos;s design a system that fits your site, <span className="text-primary">your bill, your budget.</span>
            </>
          )}
        </h1>
        <p className="mt-4 text-foreground/70 text-lg max-w-2xl">
          {topicMeta
            ? topicMeta.summary
            : "Fill out the form below and your request goes straight to Seth and the Accutek team."}
        </p>

        <div className="mt-12">
          <HCPLeadCapture topic={topic} topicLabel={topicMeta?.cta} />
        </div>
      </div>
    </section>
  );
}

export default function QuotePageClient() {
  return (
    <Suspense fallback={null}>
      <QuotePageInner />
    </Suspense>
  );
}
