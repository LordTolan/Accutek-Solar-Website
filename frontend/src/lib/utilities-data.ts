export interface UtilityGuide {
  slug: string;
  name: string;
  title: string;
  description: string;
  lede: string;
  steps: string[];
  notes: string[];
  sources: { label: string; href: string }[];
}

export const UTILITY_GUIDES: UtilityGuide[] = [
  {
    slug: "duke-energy-indiana",
    name: "Duke Energy Indiana",
    title: "Duke Energy Indiana Solar Interconnection",
    description:
      "General interconnection steps for Duke Energy Indiana solar customers. No export-credit rates or project timelines.",
    lede: "Duke Energy Indiana is one of the investor-owned utilities in Accutek's Indiana service area. Interconnection is a utility process with its own application, review, and permission to operate.",
    steps: [
      "Confirm the account is served by Duke Energy Indiana.",
      "Complete the site design, including the electrical one-line and equipment specifications the utility asks for.",
      "Submit the interconnection application through Duke Energy Indiana's customer-owned generation process. The Indiana Utility Regulatory Commission links Duke's interconnection materials from its net-metering resource page.",
      "Wait for the utility's review. Do not energize a grid-tied system before the utility grants permission.",
      "Complete required inspections, then the utility meter work and permission to operate.",
    ],
    notes: [
      "Indiana's current framework for new customer-owned generation is excess distributed generation, not a single statewide net-metering rate. The credit method and amount are set by the utility tariff and can change.",
      "Accutek handles interconnection paperwork for systems we install. The utility makes the approval decision.",
    ],
    sources: [
      {
        label: "Duke Energy, Apply for Grid Connection (Indiana)",
        href: "https://www.duke-energy.com/home/products/renewable%20energy/generate%20your%20own?jur=IN01",
      },
      {
        label: "Indiana Utility Regulatory Commission, Net Metering Resource Page",
        href: "https://www.in.gov/iurc/news-and-notices/newsroom/2017-technical-conference-addressing-questions-re-implementation-of-net-metering-legislation-sea-309/net-metering-resource-page/",
      },
    ],
  },
  {
    slug: "aes-indiana",
    name: "AES Indiana",
    title: "AES Indiana Solar Interconnection",
    description:
      "General interconnection steps for AES Indiana solar customers. No export-credit rates or project timelines.",
    lede: "AES Indiana publishes an interconnection process for customer-owned generation. Most Accutek customers in this territory are outside AES Indiana's core Indianapolis service area, but the steps matter when a property is on AES Indiana.",
    steps: [
      "Confirm the account is served by AES Indiana.",
      "AES Indiana says customers must submit an interconnection application before connecting a generating facility. Applications are submitted online.",
      "AES Indiana describes Level 1 applications as the common path for smaller residential systems, with higher levels for larger systems.",
      "AES Indiana says inverters connecting to its system must be IEEE 1547-2018 compliant and UL 1741 certified.",
      "After approval and a signed interconnection agreement, AES Indiana says it installs a bi-directional meter. Do not operate in parallel with the grid before permission.",
    ],
    notes: [
      "AES Indiana says customers with systems up to 1 MW may qualify for its Excess DG Rate under Rider 16. The rate itself is set by tariff and updated by filing. This page does not publish the current rate.",
      "AES Indiana publishes application review steps on its interconnection page. Those published steps are the utility's process, not a promise of a total project schedule.",
    ],
    sources: [
      {
        label: "AES Indiana, Interconnections",
        href: "https://www.aesindiana.com/interconnections",
      },
      {
        label: "AES Indiana, Solar FAQs",
        href: "https://www.aesindiana.com/solar-faqs",
      },
    ],
  },
  {
    slug: "ameren-illinois",
    name: "Ameren Illinois",
    title: "Ameren Illinois Solar Interconnection",
    description:
      "General interconnection and net-metering steps for Ameren Illinois solar customers. No export-credit rates or project timelines.",
    lede: "Ameren Illinois serves much of Accutek's east-central Illinois territory. Customer-owned solar needs an interconnection application, and net metering is a separate compensation choice.",
    steps: [
      "Confirm the account is served by Ameren Illinois.",
      "Ameren Illinois says customers can apply online for interconnection, net metering, and qualifying-facility applications. A certified installer typically submits the paperwork, and Ameren communicates through PowerClerk.",
      "Illinois interconnection follows Illinois Administrative Code Parts 466 and 467. Application level depends on system size.",
      "If net metering is requested, Ameren Illinois says the applicant chooses a netting method. For applications after January 1, 2025, Ameren says excess generation is credited to the bill's supply section.",
      "Wait for utility approval, inspection, and permission to operate before the system runs in parallel with the grid.",
    ],
    notes: [
      "Ameren Illinois also publishes smart-inverter rebate information. Rebate amounts and eligibility change. Confirm the current offer on Ameren's page before treating a rebate as part of a project.",
      "Illinois Shines is a separate state incentive administered by the Illinois Power Agency. It is not an Ameren interconnection approval.",
    ],
    sources: [
      {
        label: "Ameren Illinois, Customer-Owned Solar",
        href: "https://www.ameren.com/service/renewables/solar",
      },
      {
        label: "Illinois Power Agency, Illinois Shines",
        href: "https://ipa.illinois.gov/renewable-resources/illinois-shines-info.html",
      },
    ],
  },
  {
    slug: "rural-electric-co-ops",
    name: "Rural electric cooperatives",
    title: "Rural Electric Co-op Solar Interconnection",
    description:
      "General steps for solar interconnection with rural electric cooperatives in Indiana and Illinois. Rules vary by co-op.",
    lede: "Rural electric cooperatives set their own interconnection and billing rules. There is no single co-op tariff for west-central Indiana or east-central Illinois.",
    steps: [
      "Identify the cooperative on the electric bill. Do not assume the nearest city utility serves a rural account.",
      "Ask the cooperative for its current interconnection application, insurance or inspection requirements, and any size limit.",
      "Ask how excess generation is credited, and whether the credit expires. Get the answer from the cooperative, not from a neighboring utility's tariff.",
      "Submit the application and wait for written approval before the system operates in parallel.",
      "Complete the cooperative's inspection and meter requirements.",
    ],
    notes: [
      "Cooperative boards and policies change. A rule that applied to a neighbor's older system may not apply to a new application.",
      "Accutek can prepare the technical package. The cooperative decides interconnection and billing treatment.",
    ],
    sources: [
      {
        label: "Indiana Utility Regulatory Commission, Net Metering Resource Page",
        href: "https://www.in.gov/iurc/news-and-notices/newsroom/2017-technical-conference-addressing-questions-re-implementation-of-net-metering-legislation-sea-309/net-metering-resource-page/",
      },
    ],
  },
];

export function getUtilityGuide(slug: string) {
  return UTILITY_GUIDES.find((guide) => guide.slug === slug);
}
