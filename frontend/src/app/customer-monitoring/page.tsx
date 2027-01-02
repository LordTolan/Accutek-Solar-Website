import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import { MONITORING_LINKS } from "@/lib/monitoring-links";

const PAGE_PATH = "/customer-monitoring/";
const PAGE_TITLE = "Customer Monitoring Hub";
const PAGE_DESCRIPTION =
  "Find solar, battery, and generator monitoring portals, plus electric utility account sign-in for Duke Energy Indiana, AES Indiana, Ameren Illinois, and rural co-ops. Live readings stay in each provider's own app or portal.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: `${PAGE_TITLE} | Accutek Solar`,
    description: PAGE_DESCRIPTION,
    url: PAGE_PATH,
  },
};

const JUMP = [
  { href: "#solar-battery", label: "Solar & battery" },
  { href: "#generators", label: "Generators" },
  { href: "#utility-accounts", label: "Utility accounts" },
  { href: "#need-help", label: "Need help?" },
];

function ExternalCta({
  href,
  children,
  testId,
}: {
  href: string;
  children: ReactNode;
  testId: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="interactive-lift inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground hover:shadow-green-glow focus-ring sm:w-auto"
      data-testid={testId}
    >
      {children}
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

function SecondaryLink({
  href,
  children,
  testId,
}: {
  href: string;
  children: ReactNode;
  testId?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="interactive-lift inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border border-border bg-card px-5 py-3.5 text-sm font-bold uppercase tracking-wider hover:border-primary hover:text-primary focus-ring sm:w-auto"
      data-testid={testId}
    >
      {children}
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

function BrandCard({
  id,
  kicker,
  title,
  note,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <article
      id={id}
      className="interactive-lift scroll-mt-28 rounded-2xl border border-border bg-card p-5 md:p-6 shadow-ambient"
      data-testid={`card-${id}`}
    >
      <p className="text-[10px] uppercase tracking-[0.22em] font-mono text-primary mb-2">{kicker}</p>
      <h3 className="text-2xl font-heading font-extrabold text-foreground text-balance">{title}</h3>
      <p className="mt-3 text-foreground/80 leading-relaxed max-w-[65ch]">{note}</p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>
    </article>
  );
}

export default function CustomerMonitoringPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-card/30">
        <div className="absolute inset-0 grid-bg grid-bg-fade opacity-40 pointer-events-none" />
        <Reveal className="relative container mx-auto container-px py-12 md:py-20 max-w-4xl">
          <p className="text-[10px] uppercase tracking-[0.22em] font-mono text-primary mb-3">
            // CUSTOMERS
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-balance leading-[1.05]">
            Customer Monitoring Hub
          </h1>
          <p className="mt-5 text-lg text-foreground/75 max-w-[65ch] leading-relaxed">
            One place for Accutek Solar customers to open the monitoring portals
            and the electric utility account that belong to your equipment and
            your bill. This page is links and guidance only.
          </p>
          <p className="mt-4 text-base text-foreground/80 max-w-[65ch] leading-relaxed">
            Live readings appear in each provider&apos;s own app or portal, not
            on this site. Accutek Solar does not manage those portal accounts or
            passwords.
          </p>
        </Reveal>
      </section>

      <div className="container mx-auto container-px py-8 md:py-10 max-w-4xl">
        <nav aria-label="On this page" className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {JUMP.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="interactive-lift inline-flex min-h-12 items-center justify-center rounded-md border border-border bg-card px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary focus-ring"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="container mx-auto container-px pb-28 md:pb-20 max-w-4xl space-y-12">
        <section id="solar-battery" className="scroll-mt-28 space-y-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] font-mono text-primary mb-2">
              // SOLAR AND BATTERY
            </p>
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground text-balance">
              Solar and battery monitoring
            </h2>
            <p className="mt-3 text-foreground/75 leading-relaxed max-w-[65ch]">
              Use the portal or app that matches the equipment on your system.
              These are manufacturer tools, not an Accutek login.
            </p>
          </div>

          <BrandCard
            id="sma"
            kicker="// SMA"
            title="SMA Sunny Portal and Sunny Boy"
            note="SMA customers with an SMA inverter, including Sunny Boy, use Sunny Portal powered by ennexOS on the web and the SMA Energy App on a phone. SMA says the Energy App uses the same Sunny Portal login."
          >
            <ExternalCta href={MONITORING_LINKS.smaPortal} testId="link-sma-portal">
              Open Sunny Portal
            </ExternalCta>
            <SecondaryLink href={MONITORING_LINKS.smaEnergyApp} testId="link-sma-energy-app">
              SMA Energy App
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.smaEnergyAppIos} testId="link-sma-ios">
              iPhone app
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.smaEnergyAppAndroid} testId="link-sma-android">
              Android app
            </SecondaryLink>
          </BrandCard>

          <div className="rounded-xl border border-border bg-background/60 p-4 md:p-5">
            <h3 className="font-heading text-lg font-bold text-foreground">How to get into Sunny Portal</h3>
            <ol className="mt-3 list-decimal pl-5 space-y-2 text-foreground/80 leading-relaxed">
              <li>
                Open{" "}
                <a
                  href={MONITORING_LINKS.smaPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-medium hover:underline break-all"
                >
                  ennexos.sunnyportal.com
                </a>
                .
              </li>
              <li>
                SMA&apos;s Sunny Portal manual says existing users sign in with
                the email or user name and password for their SMA ID.
              </li>
              <li>
                SMA America says new users register a new account on that same
                portal. If the system is not listed after you sign in, contact
                Accutek Solar rather than creating a second account.
              </li>
            </ol>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Older Sunny Portal Classic logins use the same credentials,
              according to SMA. Password resets happen on SMA&apos;s site.
            </p>
          </div>

          <BrandCard
            id="solaredge"
            kicker="// SOLAREDGE"
            title="SolarEdge"
            note="SolarEdge system owners use the SolarEdge monitoring portal on the web and the mySolarEdge app on a phone. SolarEdge says a new system owner should contact the installer to set up the account."
          >
            <ExternalCta href={MONITORING_LINKS.solarEdgePortal} testId="link-solaredge-portal">
              Open SolarEdge portal
            </ExternalCta>
            <SecondaryLink href={MONITORING_LINKS.solarEdgeApp} testId="link-solaredge-app">
              mySolarEdge app
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.solarEdgeIos} testId="link-solaredge-ios">
              iPhone app
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.solarEdgeAndroid} testId="link-solaredge-android">
              Android app
            </SecondaryLink>
          </BrandCard>

          <BrandCard
            id="schneider"
            kicker="// SCHNEIDER ELECTRIC"
            title="Schneider Insight"
            note="Schneider Electric solar and storage systems that use InsightHome or InsightFacility are monitored in InsightCloud on the web and the InsightMobile SE app. Schneider says the app and InsightCloud share the same login."
          >
            <ExternalCta href={MONITORING_LINKS.insightCloud} testId="link-insight-cloud">
              Open InsightCloud
            </ExternalCta>
            <SecondaryLink href={MONITORING_LINKS.insightMobileInfo} testId="link-insight-app">
              InsightMobile SE
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.insightMobileIos} testId="link-insight-ios">
              iPhone app
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.insightMobileAndroid} testId="link-insight-android">
              Android app
            </SecondaryLink>
          </BrandCard>

          <BrandCard
            id="sol-ark"
            kicker="// SOL-ARK"
            title="Sol-Ark"
            note="Sol-Ark system owners use the MySolArk web portal and the MySolArk V2 app. Sol-Ark says an active MySolArk account is required, and existing users can sign in with their current MySolArk credentials."
          >
            <ExternalCta href={MONITORING_LINKS.solArkPortal} testId="link-solark-portal">
              Open MySolArk
            </ExternalCta>
            <SecondaryLink href={MONITORING_LINKS.solArkAppInfo} testId="link-solark-app">
              MySolArk V2 app
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.solArkIos} testId="link-solark-ios">
              iPhone app
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.solArkAndroid} testId="link-solark-android">
              Android app
            </SecondaryLink>
          </BrandCard>

          <BrandCard
            id="pwrcell"
            kicker="// GENERAC PWRCELL"
            title="Generac PWRcell"
            note="Generac PWRcell solar and battery owners use PWRview. Generac documents the PWRview app for system owners, and the PWRview web sign-in is at mypwrview.generac.com."
          >
            <ExternalCta href={MONITORING_LINKS.pwrViewWeb} testId="link-pwrview-web">
              Open PWRview
            </ExternalCta>
            <SecondaryLink href={MONITORING_LINKS.pwrViewInfo} testId="link-pwrview-info">
              PWRview overview
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.pwrViewIos} testId="link-pwrview-ios">
              iPhone app
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.pwrViewAndroid} testId="link-pwrview-android">
              Android app
            </SecondaryLink>
          </BrandCard>

          <BrandCard
            id="emporia"
            kicker="// EMPORIA"
            title="Emporia"
            note="Emporia customers use the Emporia app or the Emporia web portal to see home energy data from Emporia devices such as a Vue monitor. Emporia says device setup happens in the mobile app."
          >
            <ExternalCta href={MONITORING_LINKS.emporiaWeb} testId="link-emporia-web">
              Open Emporia web portal
            </ExternalCta>
            <SecondaryLink href={MONITORING_LINKS.emporiaApp} testId="link-emporia-app">
              Emporia app page
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.emporiaIos} testId="link-emporia-ios">
              iPhone app
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.emporiaAndroid} testId="link-emporia-android">
              Android app
            </SecondaryLink>
          </BrandCard>
        </section>

        <section id="generators" className="scroll-mt-28 space-y-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] font-mono text-primary mb-2">
              // GENERATORS
            </p>
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground text-balance">
              Generator monitoring
            </h2>
            <p className="mt-3 text-foreground/75 leading-relaxed max-w-[65ch]">
              Standby generator status lives in the generator maker&apos;s own
              app. Accutek installs Kohler and services Generac and Cummins.
            </p>
          </div>

          <BrandCard
            id="kohler"
            kicker="// KOHLER"
            title="Kohler Energy Management"
            note="Kohler currently names its home standby generator monitoring app KOHLER Energy Management. Kohler says this app replaced OnCue, and that owners create a new account even if they used OnCue before."
          >
            <ExternalCta href={MONITORING_LINKS.kohlerAppInfo} testId="link-kohler-app">
              Kohler app page
            </ExternalCta>
            <SecondaryLink href={MONITORING_LINKS.kohlerIos} testId="link-kohler-ios">
              iPhone app
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.kohlerAndroid} testId="link-kohler-android">
              Android app
            </SecondaryLink>
          </BrandCard>

          <BrandCard
            id="generac-generator"
            kicker="// GENERAC"
            title="Generac Mobile Link"
            note="Generac home standby generator owners use Mobile Link. Generac says most models can also be monitored in the Mobile Link web app, and that Next Generation Series generators currently use the mobile app only."
          >
            <ExternalCta href={MONITORING_LINKS.mobileLinkWeb} testId="link-mobilelink-web">
              Open Mobile Link
            </ExternalCta>
            <SecondaryLink href={MONITORING_LINKS.mobileLinkInfo} testId="link-mobilelink-info">
              Mobile Link overview
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.mobileLinkIos} testId="link-mobilelink-ios">
              iPhone app
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.mobileLinkAndroid} testId="link-mobilelink-android">
              Android app
            </SecondaryLink>
          </BrandCard>

          <BrandCard
            id="cummins"
            kicker="// CUMMINS"
            title="Cummins Connect Cloud"
            note="Cummins names Connect Cloud as the remote monitoring app for its home standby generators. Use the official Cummins app page or the store listing for your phone."
          >
            <ExternalCta href={MONITORING_LINKS.cumminsAppInfo} testId="link-cummins-app">
              Cummins app page
            </ExternalCta>
            <SecondaryLink href={MONITORING_LINKS.cumminsIos} testId="link-cummins-ios">
              iPhone app
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.cumminsAndroid} testId="link-cummins-android">
              Android app
            </SecondaryLink>
          </BrandCard>
        </section>

        <section id="utility-accounts" className="scroll-mt-28 space-y-5">
          <div className="rounded-2xl border-2 border-secondary/40 bg-card p-5 md:p-6">
            <p className="text-[10px] uppercase tracking-[0.22em] font-mono text-secondary mb-2">
              // ELECTRIC UTILITY ACCOUNTS
            </p>
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground text-balance">
              Utility bill and account
            </h2>
            <p className="mt-3 inline-flex rounded-md border border-secondary/30 bg-secondary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-secondary">
              Not solar or generator monitoring
            </p>
            <p className="mt-4 text-foreground/80 leading-relaxed max-w-[65ch]">
              These links open the electric utility named on the bill. They are
              for bills, payments, and utility usage history. Accutek Solar does
              not manage utility accounts or passwords.
            </p>
          </div>

          <UtilityCard
            id="duke-energy"
            title="Duke Energy Indiana"
            note="Duke Energy is the investor-owned utility for many Accutek customers in Indiana."
            signInHref={MONITORING_LINKS.dukeSignIn}
            signInLabel="Duke Energy sign in"
            guideHref="/utilities/duke-energy-indiana/"
            testId="link-duke-signin"
          />
          <UtilityCard
            id="aes-indiana"
            title="AES Indiana"
            note="AES Indiana serves some properties in the wider Indiana area. Confirm the utility named on the bill."
            signInHref={MONITORING_LINKS.aesSignIn}
            signInLabel="AES Indiana sign in"
            guideHref="/utilities/aes-indiana/"
            testId="link-aes-signin"
          />
          <UtilityCard
            id="ameren-illinois"
            title="Ameren Illinois"
            note="Ameren Illinois serves much of Accutek's east-central Illinois territory."
            signInHref={MONITORING_LINKS.amerenSignIn}
            signInLabel="Ameren sign in"
            guideHref="/utilities/ameren-illinois/"
            testId="link-ameren-signin"
          />
          <article
            id="rural-coops"
            className="scroll-mt-28 rounded-2xl border border-border bg-card p-5 md:p-6 shadow-ambient"
            data-testid="card-rural-coops"
          >
            <p className="text-[10px] uppercase tracking-[0.22em] font-mono text-secondary mb-2">
              // UTILITY ACCOUNT
            </p>
            <h3 className="text-2xl font-heading font-extrabold text-foreground">
              Rural electric cooperatives
            </h3>
            <p className="mt-3 text-foreground/80 leading-relaxed max-w-[65ch]">
              This site covers rural electric cooperatives as a group. It does
              not name individual co-ops. Use the cooperative printed on the
              electric bill, then open that co-op&apos;s own account site.
            </p>
            <div className="mt-5">
              <Link
                href="/utilities/rural-electric-co-ops/"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border border-border px-5 py-3.5 text-sm font-bold uppercase tracking-wider hover:border-primary hover:text-primary transition focus-ring sm:w-auto"
                data-testid="link-coop-guide"
              >
                Co-op utility guide
              </Link>
            </div>
          </article>
        </section>

        <section
          id="need-help"
          className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-ambient"
          data-testid="section-need-help"
        >
          <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-foreground">
            Need help? Contact Accutek
          </h2>
          <p className="mt-3 text-foreground/75 leading-relaxed max-w-[65ch]">
            If a portal will not load, a system is missing after you sign in, or
            you need service on equipment Accutek installed, call or write us.
            We can help with the installation. We cannot sign in to a
            manufacturer or utility account as you, and we do not keep those
            passwords.
          </p>
          <ul className="mt-6 space-y-4">
            <li className="flex items-start gap-3">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <a
                href="tel:+18128787343"
                className="min-h-12 inline-flex items-center text-lg font-heading font-bold text-foreground hover:text-primary focus-ring rounded-md"
                data-testid="help-phone"
              >
                (812) 878-7343
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <a
                href="mailto:solarseth7@yahoo.com"
                className="min-h-12 inline-flex items-center text-foreground/85 hover:text-primary focus-ring rounded-md break-all"
              >
                solarseth7@yahoo.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="text-foreground/75 leading-relaxed">
                9797 S Rangeline Rd.
                <br />
                Clinton, IN 47842
              </span>
            </li>
          </ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/contact/"
              className="interactive-lift inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground hover:shadow-green-glow focus-ring sm:w-auto"
              data-testid="help-contact"
            >
              Contact Accutek <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/quote/"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border border-border px-5 py-3.5 text-sm font-bold uppercase tracking-wider hover:border-primary transition focus-ring sm:w-auto"
              data-testid="help-quote"
            >
              Get Quote
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}

function UtilityCard({
  id,
  title,
  note,
  signInHref,
  signInLabel,
  guideHref,
  testId,
}: {
  id: string;
  title: string;
  note: string;
  signInHref: string;
  signInLabel: string;
  guideHref: string;
  testId: string;
}) {
  return (
    <article
      id={id}
      className="scroll-mt-28 rounded-2xl border border-border bg-card p-5 md:p-6 shadow-ambient"
      data-testid={`card-${id}`}
    >
      <p className="text-[10px] uppercase tracking-[0.22em] font-mono text-secondary mb-2">
        // UTILITY ACCOUNT
      </p>
      <h3 className="text-2xl font-heading font-extrabold text-foreground">{title}</h3>
      <p className="mt-3 text-foreground/80 leading-relaxed max-w-[65ch]">{note}</p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={signInHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-secondary px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-secondary-foreground hover:opacity-95 transition focus-ring sm:w-auto"
          data-testid={testId}
        >
          {signInLabel}
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
        <Link
          href={guideHref}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-md border border-border px-5 py-3.5 text-sm font-bold uppercase tracking-wider hover:border-primary hover:text-primary transition focus-ring sm:w-auto"
        >
          Utility guide
        </Link>
      </div>
    </article>
  );
}
