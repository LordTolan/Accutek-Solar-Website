import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Smartphone,
  Zap,
} from "lucide-react";
import { MONITORING_LINKS } from "@/lib/monitoring-links";

const PAGE_PATH = "/customer-monitoring/";
const PAGE_TITLE = "Customer Monitoring Hub";
const PAGE_DESCRIPTION =
  "Find SMA Sunny Portal, Sunny Boy monitoring, the Emporia app, and your Duke Energy account. Live readings stay in each provider's own app or portal, not on this site.";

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
  { href: "#sma-sunny-portal", label: "SMA Sunny Portal" },
  { href: "#sunny-boy", label: "Sunny Boy" },
  { href: "#emporia", label: "Emporia" },
  { href: "#duke-energy", label: "Duke Energy" },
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
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground hover:shadow-green-glow transition focus-ring sm:w-auto"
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
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border border-border bg-card px-5 py-3.5 text-sm font-bold uppercase tracking-wider hover:border-primary hover:text-primary transition focus-ring sm:w-auto"
      data-testid={testId}
    >
      {children}
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

export default function CustomerMonitoringPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-card/30">
        <div className="absolute inset-0 grid-bg grid-bg-fade opacity-40 pointer-events-none" />
        <div className="relative container mx-auto container-px py-12 md:py-20 max-w-4xl">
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
        </div>
      </section>

      <div className="container mx-auto container-px py-8 md:py-10 max-w-4xl">
        <nav aria-label="On this page" className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          {JUMP.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-border bg-card px-4 py-3 text-sm font-medium hover:border-primary hover:text-primary transition focus-ring"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="container mx-auto container-px pb-28 md:pb-20 max-w-4xl space-y-8">
        <section
          id="sma-sunny-portal"
          className="scroll-mt-24 rounded-2xl border border-border bg-card p-5 md:p-8 shadow-ambient"
          data-testid="section-sma-portal"
        >
          <p className="text-[10px] uppercase tracking-[0.22em] font-mono text-primary mb-3">
            // SOLAR MONITORING
          </p>
          <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-foreground text-balance">
            SMA Sunny Portal
          </h2>
          <p className="mt-4 text-foreground/80 leading-relaxed max-w-[65ch]">
            SMA customers with an SMA inverter use Sunny Portal powered by
            ennexOS to see system status, energy flows, and yield. SMA America
            names this as the central portal for operators and installers.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ExternalCta href={MONITORING_LINKS.smaPortal} testId="link-sma-portal">
              Open Sunny Portal
            </ExternalCta>
            <SecondaryLink href={MONITORING_LINKS.smaPortalInfo} testId="link-sma-portal-info">
              SMA portal overview
            </SecondaryLink>
          </div>
          <div className="mt-6 rounded-xl border border-border bg-background/60 p-4 md:p-5">
            <h3 className="font-heading text-lg font-bold text-foreground">How to get in</h3>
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
                portal. SMA&apos;s ID page says the SMA ID is the login for
                Sunny Portal and the SMA Energy App.
              </li>
            </ol>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Password resets and account recovery happen on SMA&apos;s site.
              Accutek Solar does not hold or reset SMA portal passwords.
            </p>
          </div>
        </section>

        <section
          id="sunny-boy"
          className="scroll-mt-24 rounded-2xl border border-border bg-card p-5 md:p-8 shadow-ambient"
          data-testid="section-sunny-boy"
        >
          <p className="text-[10px] uppercase tracking-[0.22em] font-mono text-primary mb-3">
            // SMA INVERTERS
          </p>
          <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-foreground text-balance">
            Sunny Boy
          </h2>
          <p className="mt-4 text-foreground/80 leading-relaxed max-w-[65ch]">
            SMA documents Sunny Boy monitoring in Sunny Portal and the SMA
            Energy App. The Energy App is the phone view. Sunny Portal is the
            web view. SMA says the Energy App uses your Sunny Portal login
            details.
          </p>
          <ul className="mt-4 list-disc pl-5 space-y-2 text-foreground/80 leading-relaxed max-w-[65ch]">
            <li>
              Use the{" "}
              <a
                href={MONITORING_LINKS.smaEnergyApp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-medium hover:underline"
              >
                SMA Energy App
              </a>{" "}
              on a phone or tablet to see production and related energy figures.
            </li>
            <li>
              Use{" "}
              <a
                href={MONITORING_LINKS.smaPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-medium hover:underline"
              >
                Sunny Portal powered by ennexOS
              </a>{" "}
              in a browser for the fuller system view.
            </li>
            <li>
              SMA America says you or your installer register the system in
              Sunny Portal. If your system is not listed after you sign in,
              contact Accutek Solar rather than creating a second account.
            </li>
          </ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ExternalCta href={MONITORING_LINKS.smaEnergyApp} testId="link-sma-energy-app">
              SMA Energy App
            </ExternalCta>
            <SecondaryLink href={MONITORING_LINKS.smaEnergyAppIos} testId="link-sma-ios">
              iPhone app
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.smaEnergyAppAndroid} testId="link-sma-android">
              Android app
            </SecondaryLink>
          </div>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-[65ch]">
            First-time access: SMA&apos;s manuals say you need an SMA ID and an
            internet connection, then you sign in at Sunny Portal. If you have
            never used an SMA service, SMA says you can create that ID while
            registering, or start at{" "}
            <a
              href={MONITORING_LINKS.smaId}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-medium hover:underline"
            >
              account.sma.energy
            </a>
            . Older Sunny Portal Classic logins use the same credentials,
            according to SMA. If a bookmark still opens{" "}
            <a
              href={MONITORING_LINKS.smaPortalClassic}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-medium hover:underline"
            >
              sunnyportal.com
            </a>
            , SMA says those login details still apply.
          </p>
        </section>

        <section
          id="emporia"
          className="scroll-mt-24 rounded-2xl border border-border bg-card p-5 md:p-8 shadow-ambient"
          data-testid="section-emporia"
        >
          <p className="text-[10px] uppercase tracking-[0.22em] font-mono text-primary mb-3">
            // ENERGY MONITORING
          </p>
          <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-foreground text-balance">
            Emporia
          </h2>
          <p className="mt-4 text-foreground/80 leading-relaxed max-w-[65ch]">
            Emporia customers use the Emporia app or the Emporia web portal to
            see home energy data from Emporia devices such as a Vue monitor.
            Emporia says the app is free, and that device setup happens in the
            mobile app. Monitoring also works in the web portal.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ExternalCta href={MONITORING_LINKS.emporiaWeb} testId="link-emporia-web">
              Open Emporia web portal
            </ExternalCta>
            <SecondaryLink href={MONITORING_LINKS.emporiaApp} testId="link-emporia-app">
              Emporia app page
            </SecondaryLink>
          </div>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <SecondaryLink href={MONITORING_LINKS.emporiaIos} testId="link-emporia-ios">
              iPhone app
            </SecondaryLink>
            <SecondaryLink href={MONITORING_LINKS.emporiaAndroid} testId="link-emporia-android">
              Android app
            </SecondaryLink>
          </div>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-[65ch]">
            Sign in with the Emporia account created for your devices. Accutek
            Solar does not manage Emporia logins or passwords.
          </p>
        </section>

        <section
          id="duke-energy"
          className="scroll-mt-24 rounded-2xl border-2 border-secondary/40 bg-card p-5 md:p-8 shadow-ambient"
          data-testid="section-duke-energy"
        >
          <p className="text-[10px] uppercase tracking-[0.22em] font-mono text-secondary mb-3">
            // ELECTRIC UTILITY ACCOUNT
          </p>
          <div className="flex items-start gap-3">
            <div className="mt-1 hidden sm:grid h-12 w-12 shrink-0 place-items-center rounded-lg border border-secondary/30 bg-secondary/10 text-secondary">
              <Zap className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-foreground text-balance">
                Duke Energy account
              </h2>
              <p className="mt-2 inline-flex rounded-md border border-secondary/30 bg-secondary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-secondary">
                Utility bill and account, not solar monitoring
              </p>
            </div>
          </div>
          <p className="mt-4 text-foreground/80 leading-relaxed max-w-[65ch]">
            Duke Energy is the electric utility for many Accutek customers in
            Indiana. Use Duke Energy&apos;s own sign-in page for your bill,
            payments, and utility usage history. That account is separate from
            SMA or Emporia monitoring.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={MONITORING_LINKS.dukeSignIn}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-secondary px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-secondary-foreground hover:opacity-95 transition focus-ring sm:w-auto"
              data-testid="link-duke-signin"
            >
              Duke Energy sign in
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <SecondaryLink href={MONITORING_LINKS.dukeMyAccount} testId="link-duke-account">
              Duke Energy My Account
            </SecondaryLink>
          </div>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-[65ch]">
            Accutek Solar does not manage Duke Energy accounts or passwords.
            Other utilities, including Ameren Illinois and rural co-ops, use
            their own account sites.
          </p>
        </section>

        <section
          id="need-help"
          className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-ambient"
          data-testid="section-need-help"
        >
          <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-foreground">
            Need help? Contact Accutek
          </h2>
          <p className="mt-3 text-foreground/75 leading-relaxed max-w-[65ch]">
            If a portal will not load, a system is missing after you sign in, or
            you need service on equipment Accutek installed, call or write us.
            We can help with the installation. We cannot sign in to SMA,
            Emporia, or Duke Energy as you, and we do not keep those passwords.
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
            <li className="flex items-start gap-3">
              <Smartphone className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="text-foreground/75 leading-relaxed">
                Live production and usage numbers stay in the SMA, Emporia, or
                Duke Energy app or portal you opened above.
              </span>
            </li>
          </ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/contact/"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground hover:shadow-green-glow transition focus-ring sm:w-auto"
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

        <section className="space-y-3 border-t border-border pt-8" data-testid="section-sources">
          <h2 className="text-xl font-heading font-extrabold text-foreground">Official sources</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={MONITORING_LINKS.smaPortalInfo} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-words">
                SMA America, Sunny Portal powered by ennexOS
              </a>
            </li>
            <li>
              <a href={MONITORING_LINKS.smaLoginManual} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-words">
                SMA manual, log in to Sunny Portal as an existing user
              </a>
            </li>
            <li>
              <a href={MONITORING_LINKS.smaIdManual} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-words">
                SMA manual, registering an SMA ID
              </a>
            </li>
            <li>
              <a href={MONITORING_LINKS.smaEnergyApp} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-words">
                SMA America, SMA Energy App
              </a>
            </li>
            <li>
              <a href={MONITORING_LINKS.emporiaApp} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-words">
                Emporia Energy, Emporia App
              </a>
            </li>
            <li>
              <a href={MONITORING_LINKS.dukeSignIn} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-words">
                Duke Energy, Sign In to My Account
              </a>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
