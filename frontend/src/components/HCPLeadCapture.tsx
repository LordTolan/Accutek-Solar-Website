"use client";

import Script from "next/script";
import { CalendarClock, Cpu } from "lucide-react";

const HCP_TOKEN = "00b573cbf4914e25b1cf35dd4028831f";
const HCP_ORG = "Accutek-Solar";
const HCP_SCRIPT = `https://online-booking.housecallpro.com/script.js?token=${HCP_TOKEN}&orgName=${HCP_ORG}`;
const HCP_LEAD_BASE = `https://book.housecallpro.com/lead-form/${HCP_ORG}/${HCP_TOKEN}`;

export default function HCPLeadCapture({
  topic,
  topicLabel,
}: {
  topic?: string;
  topicLabel?: string;
}) {
  const leadSrc = topic
    ? `${HCP_LEAD_BASE}?utm_source=accutek-site&utm_medium=quote-form&utm_campaign=${encodeURIComponent(topic)}`
    : HCP_LEAD_BASE;

  return (
    <section className="bg-card rounded-xl border border-border shadow-ambient overflow-hidden" data-testid="hcp-lead-capture">
      <header className="px-6 md:px-10 pt-7 pb-5 border-b border-border bg-muted/40">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] font-mono text-primary">
          <Cpu className="w-3 h-3" /> // HOUSECALL PRO LEAD FORM
        </div>
        <h2 className="mt-2 font-heading text-2xl md:text-3xl font-extrabold">
          {topicLabel ? topicLabel : "Request your free estimate"}
        </h2>
        <p className="mt-1.5 text-foreground/65 text-sm">
          Submit below — your request goes straight to Seth and the Accutek team.
          {topicLabel ? " Please mention this request type in the notes if the form asks for details." : ""}
        </p>
        {topic ? (
          <p className="mt-3 text-xs font-mono uppercase tracking-[0.14em] text-primary" data-testid="lead-topic-tag">
            Lead tag: {topic}
          </p>
        ) : null}
      </header>

      <div className="relative">
        <div className="absolute inset-0 grid place-items-center text-muted-foreground text-xs font-mono pointer-events-none" aria-hidden="true">
          <div className="flex items-center gap-2"><CalendarClock className="w-4 h-4" /> Loading form&hellip;</div>
        </div>

        <iframe
          id="hcp-lead-iframe"
          src={leadSrc}
          title="Accutek Solar — Lead Capture (Housecall Pro)"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="payment *; clipboard-write *"
          className="relative w-full block bg-card"
          style={{ border: "none", width: "100%", height: 800 }}
          data-testid="hcp-lead-iframe"
        />
      </div>

      <Script
        id="hcp-lead-capture-script"
        src={HCP_SCRIPT}
        strategy="afterInteractive"
        async
      />

      <footer className="px-6 md:px-10 py-4 border-t border-border bg-muted/30 flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-[0.22em] font-mono text-muted-foreground">
        <span>// POWERED BY HOUSECALL PRO</span>
        <a href={leadSrc} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition" data-testid="hcp-lead-form-newtab">
          Open in a new tab ↑
        </a>
      </footer>
    </section>
  );
}
