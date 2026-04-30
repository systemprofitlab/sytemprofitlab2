const LOGOS = [
  "Zapier",
  "Stripe",
  "Twilio",
  "Mailgun",
  "Google Ads",
  "Facebook",
  "WordPress",
  "Shopify",
  "QuickBooks",
  "Calendly",
  "Zapier",
  "Stripe",
  "Twilio",
  "Mailgun",
  "Google Ads",
  "Facebook",
  "WordPress",
  "Shopify",
  "QuickBooks",
  "Calendly",
];

export default function GHLLogos() {
  return (
    <section className="py-14">
      <div className="mx-auto mb-8 max-w-7xl px-5 text-center lg:px-10">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Integrates with 2,000+ tools you already use
        </p>
      </div>
      <div className="overflow-hidden">
        <div className="flex whitespace-nowrap marquee-track">
          {LOGOS.map((logo, i) => (
            <div key={`${logo}-${i}`} className="mx-10 flex shrink-0 items-center justify-center">
              <span className="text-base font-semibold text-muted-foreground/50 transition-colors hover:text-muted-foreground/80">
                {logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
