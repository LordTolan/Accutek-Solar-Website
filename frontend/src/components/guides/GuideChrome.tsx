import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { quoteHref, type LeadTopicId, LEAD_TOPICS } from "@/lib/lead-topics";

export const AS_OF = "December 31, 2026";

export function GuideHero({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-card/30">
      <div className="absolute inset-0 grid-bg grid-bg-fade opacity-40 pointer-events-none" />
      <div className="relative container mx-auto container-px py-14 md:py-20 max-w-4xl">
        <p className="text-[10px] uppercase tracking-[0.22em] font-mono text-primary mb-3">{kicker}</p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-balance leading-[1.05]">
          {title}
        </h1>
        <p className="mt-5 text-lg text-foreground/75 max-w-[65ch] leading-relaxed">{lede}</p>
        <p className="mt-4 text-sm text-muted-foreground">Facts on this page are as of {AS_OF}.</p>
      </div>
    </section>
  );
}

export function GuideBody({ children }: { children: React.ReactNode }) {
  return (
    <article className="container mx-auto container-px py-12 md:py-16 max-w-3xl space-y-10 text-foreground/80 leading-relaxed">
      {children}
    </article>
  );
}

export function GuideSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-foreground text-balance">{title}</h2>
      {children}
    </section>
  );
}

export function Placeholder({ label }: { label: string }) {
  return (
    <p
      className="rounded-lg border border-dashed border-primary/50 bg-primary/5 px-4 py-3 text-sm text-foreground"
      data-placeholder="clint"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary block mb-1">
        Placeholder for Clint
      </span>
      {label}
    </p>
  );
}

export function SourceList({ sources }: { sources: { label: string; href: string }[] }) {
  return (
    <section className="space-y-3 border-t border-border pt-8">
      <h2 className="text-xl font-heading font-extrabold text-foreground">Sources</h2>
      <ul className="space-y-2 text-sm">
        {sources.map((source) => (
          <li key={source.href}>
            <a
              href={source.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline break-words"
            >
              {source.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="text-sm text-muted-foreground">
        This page is general information, not tax, legal, or utility advice. Confirm current program rules with the cited agency, your utility, and a qualified tax professional.
      </p>
    </section>
  );
}

export function LeadCta({
  topic,
  note,
}: {
  topic: LeadTopicId;
  note?: string;
}) {
  const item = LEAD_TOPICS[topic];
  return (
    <section className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-ambient" data-testid={`cta-${topic}`}>
      <h2 className="text-2xl font-heading font-extrabold text-foreground">{item.cta}</h2>
      <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{note ?? item.summary}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href={quoteHref(topic)}
          className="inline-flex items-center gap-2 rounded-md bg-primary text-primary-foreground px-5 py-3 text-xs font-bold uppercase tracking-wider hover:shadow-green-glow transition focus-ring"
        >
          {item.cta} <ArrowRight className="w-4 h-4" />
        </Link>
        <a
          href="tel:+18128787343"
          className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-xs font-bold uppercase tracking-wider hover:border-primary transition focus-ring"
        >
          <Phone className="w-4 h-4 text-primary" /> (812) 878-7343
        </a>
      </div>
    </section>
  );
}

export function RelatedLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
    <nav aria-label="Related pages" className="flex flex-wrap gap-2">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="rounded-md border border-border bg-card px-3 py-2 text-sm font-medium hover:border-primary hover:text-primary transition"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
