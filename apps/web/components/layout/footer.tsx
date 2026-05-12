import Link from "next/link";
import { Sprout, Box, Dna, Globe } from "lucide-react";
import { NewsletterForm } from "./newsletter-form";

const footerLinks = [
  {
    title: "PRODUCTS",
    links: [{ label: "Shop All", href: "/shop" }],
  },
  {
    title: "ABOUT",
    links: [
      { label: "Science", href: "/science" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "SeedLabs", href: "/seedlabs" },
    ],
  },
  {
    title: "INQUIRE",
    links: [
      { label: "Partner", href: "/partner" },
      { label: "Practitioners", href: "/practitioners" },
      { label: "Press", href: "/press" },
      { label: "Join", href: "/join" },
    ],
  },
  {
    title: "HELP",
    links: [
      { label: "Help", href: "/help" },
      { label: "Contact", href: "/contact" },
      { label: "My Account", href: "/account" },
      { label: "International", href: "/international" },
    ],
  },
  {
    title: "SOCIAL",
    links: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "Twitter", href: "https://twitter.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Refer", href: "/refer" },
    ],
  },
  {
    title: "LEGAL",
    links: [
      { label: "Terms + Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Consent Preferences", href: "/consent" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="w-full bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-8">
            {/* Logo */}
            <Link href="/" className="inline-flex items-center gap-1.5 group">
              <span className="text-2xl font-semibold tracking-tight">
                Seed
              </span>
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-foreground opacity-20" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary-foreground" />
              </span>
            </Link>

            {/* Tagline */}
            <p className="text-2xl md:text-3xl font-medium leading-snug tracking-tight">
              Pioneering{" "}
              <Sprout className="inline-block h-6 w-6 -mt-1 mx-0.5" />{" "}
              microbiome science{" "}
              <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded border border-primary-foreground/30 text-xs font-bold mx-0.5">
                R+D
              </span>{" "}
              <Dna className="inline-block h-6 w-6 -mt-1 mx-0.5" /> for human
              and planetary health{" "}
              <Globe className="inline-block h-6 w-6 -mt-1 mx-0.5" /> since
              2016.
            </p>

            {/* Newsletter */}
            <div className="space-y-3 pt-2">
              <p className="text-sm font-medium text-primary-foreground/90">
                Science with Seed—nerdy reads for your inbox.
              </p>
              <p className="text-xs text-primary-foreground/50">
                By signing up you consent to receive Seed emails.
              </p>
              <NewsletterForm />
            </div>

            {/* FDA Disclaimer */}
            <div className="inline-block rounded-xl border border-primary-foreground/20 px-4 py-3 max-w-sm">
              <p className="text-[10px] leading-relaxed text-primary-foreground/60">
                *These statements have not been evaluated by the Food and Drug
                Administration. This product is not intended to diagnose, treat,
                cure or prevent any disease.
              </p>
            </div>
          </div>

          {/* Right Column - Links */}
          <div className="lg:col-span-7 lg:pl-12">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-10">
              {footerLinks.map((group) => (
                <div key={group.title} className="space-y-4">
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-primary-foreground/40">
                    {group.title}
                  </h4>
                  <ul className="space-y-3">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-sm font-medium text-primary-foreground/90 hover:text-primary-foreground transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}