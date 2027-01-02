export const LEAD_TOPICS = {
  "commercial-energy-review": {
    id: "commercial-energy-review",
    cta: "Get My Commercial Energy Review",
    summary:
      "Free bill review plus a preliminary solar, battery, and demand-charge conversation for a commercial property.",
  },
  "farm-solar": {
    id: "farm-solar",
    cta: "Check My Farm for Solar",
    summary:
      "Free farm-load screening covering electric bills, major equipment, roof or ground space, and REAP readiness.",
  },
  "winter-output": {
    id: "winter-output",
    cta: "Review My Winter Solar Output",
    summary:
      "Seasonal monitoring review for an existing solar system, including snow-related production questions and inverter alerts.",
  },
  "new-construction": {
    id: "new-construction",
    cta: "Plan Solar Before Construction Starts",
    summary:
      "Builder or homeowner consultation before framing, roofing, or electrical rough-in.",
  },
  "backup-plan": {
    id: "backup-plan",
    cta: "Design My Backup Power Plan",
    summary:
      "Compare solar, battery, generator, or a combined backup plan based on outage priorities and critical loads.",
  },
  "reap-alert": {
    id: "reap-alert",
    cta: "Alert Me When REAP Grants Reopen",
    summary:
      "Ask Accutek to follow up when USDA posts a new REAP grant window. This uses the same quote form.",
  },
  "after-tax-credit": {
    id: "after-tax-credit",
    cta: "Request a Solar Quote",
    summary:
      "Ask about solar for a home in Indiana or Illinois now that the federal homeowner credit is unavailable for new systems.",
  },
} as const;

export type LeadTopicId = keyof typeof LEAD_TOPICS;

export function isLeadTopicId(value: string | null | undefined): value is LeadTopicId {
  return !!value && value in LEAD_TOPICS;
}

export function quoteHref(topic?: LeadTopicId): string {
  return topic ? `/quote/?topic=${topic}` : "/quote/";
}
