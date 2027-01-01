"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin, CalendarClock, LogIn } from "lucide-react";
import { HCP_BOOK_URL, HCP_PORTAL_URL } from "@/lib/utils";

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return (
    <footer className="mt-24 bg-card border-t border-border" data-testid="site-footer">
      <div className="container mx-auto container-px py-16 grid md:grid-cols-4 gap-10">
        <div>
          <Image
            src="/logo.png"
            alt="Accutek Solar"
            width={458}
            height={192}
            sizes="(max-width: 768px) 180px, 240px"
            className="h-12 md:h-14 w-auto object-contain mb-5"
            data-testid="footer-logo"
          />
          <p className="text-foreground/70 text-sm leading-relaxed">
            Family-owned solar & electrical contractor serving West Central Indiana and East Central Illinois since 1994.
          </p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {["NABCEP", "BBB A+", "Licensed", "32 YRS"].map((b) => (
              <span key={b} className="text-xs uppercase tracking-[0.12em] font-mono px-2.5 py-1 rounded-sm bg-primary/10 text-primary border border-primary/30">{b}</span>
            ))}
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.14em] font-mono text-primary mb-4">// EXPLORE</div>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/services" className="text-foreground/80 hover:text-primary transition">Services</Link></li>
            <li><Link href="/service-area" className="text-foreground/80 hover:text-primary transition">Service Area</Link></li>
            <li><Link href="/tools/calculator" className="text-foreground/80 hover:text-primary transition">Savings Calculator</Link></li>
            <li><Link href="/guides" className="text-foreground/80 hover:text-primary transition">Guides</Link></li>
            <li><Link href="/customer-monitoring" className="text-foreground/80 hover:text-primary transition" data-testid="footer-monitoring">Customer Monitoring</Link></li>
            <li><Link href="/guides/farm-agricultural-solar" className="text-foreground/80 hover:text-primary transition">Farm Solar</Link></li>
            <li><Link href="/guides/solar-after-federal-tax-credit" className="text-foreground/80 hover:text-primary transition">After the Tax Credit</Link></li>
            <li><Link href="/guides/reap-status" className="text-foreground/80 hover:text-primary transition">REAP Status</Link></li>
            <li><Link href="/utilities" className="text-foreground/80 hover:text-primary transition">Utility Guides</Link></li>
            <li><Link href="/blog" className="text-foreground/80 hover:text-primary transition">Blog</Link></li>
            <li><Link href="/about" className="text-foreground/80 hover:text-primary transition">About | Meet the Team</Link></li>
            <li><Link href="/quote" className="text-foreground/80 hover:text-primary transition">Free Quote</Link></li>
            <li><a href={HCP_BOOK_URL} target="_blank" rel="noopener noreferrer" className="text-foreground/80 hover:text-primary transition">Book Online</a></li>
            <li><a href={HCP_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="text-foreground/80 hover:text-primary transition font-bold text-primary">Customer Portal</a></li>
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.14em] font-mono text-primary mb-4">// CONTACT</div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 text-primary" /><a href="tel:+18128787343" className="text-foreground/85 hover:text-primary transition" data-testid="footer-phone">(812) 878-7343</a></li>
            <li className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 text-primary" /><a href="mailto:solarseth7@yahoo.com" className="text-foreground/85 hover:text-primary transition">solarseth7@yahoo.com</a></li>
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-primary" /><span className="text-foreground/75">9797 S Rangeline Rd.<br/>Clinton, IN 47842</span></li>
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.14em] font-mono text-primary mb-4">// GET STARTED</div>
          <p className="text-sm text-foreground/70">Tell us about your home or business and we'll size the right system - at no cost.</p>
          <Link href="/quote" className="mt-5 inline-flex items-center justify-center gap-2 rounded-md bg-primary text-primary-foreground px-5 py-3 text-xs font-bold uppercase tracking-wider hover:shadow-green-glow transition" data-testid="footer-cta">
            Start My Quote
          </Link>
          <a href={HCP_BOOK_URL} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center justify-center gap-2 rounded-md border border-border px-5 py-3 text-xs font-bold uppercase tracking-wider hover:border-primary transition w-full" data-testid="footer-book">
            <CalendarClock className="w-4 h-4" /> Book Online
          </a>
        </div>
      </div>
      <div className="border-t border-border bg-muted/40">
        <div className="container mx-auto container-px py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs uppercase tracking-[0.12em] font-mono text-muted-foreground">
          <div>(c) {new Date().getFullYear()} ACCUTEK SOLAR | WWW.ACCUTEKSOLAR.COM</div>
          <div>// THE FUTURE OF ENERGY</div>
        </div>
      </div>
    </footer>
  );
}
