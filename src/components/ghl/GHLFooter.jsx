import { GHL_TRIAL_URL } from "@/lib/links";
import { Zap } from "lucide-react";

const LINKS = {
  Product: ["Features", "Pricing", "Integrations"],
  "For Agencies": ["White-Label", "SaaS Mode", "Sub-Accounts"],
  Resources: ["Blog", "Help Center", "Community"],
  Company: ["About", "Privacy Policy", "Terms of Service"],
};

export default function GHLFooter() {
  return (
    <footer className="border-t border-border/50 bg-card/20">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-10 lg:py-16">
        <div className="mb-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-ghl-cyan">
                <Zap className="h-4 w-4 text-background" fill="currentColor" />
              </div>
              <span className="text-lg font-bold text-foreground">
                System Profit Lab
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              A clean landing experience for exploring HighLevel as your growth
              operating system.
            </p>
          </div>

          {Object.entries(LINKS).map(([category, items]) => (
            <div key={category}>
              <p className="mb-4 text-sm font-semibold text-foreground">
                {category}
              </p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href={GHL_TRIAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2026 System Profit Lab. All rights reserved.
          </p>
          <a
            href={GHL_TRIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Visit GoHighLevel
          </a>
        </div>
      </div>
    </footer>
  );
}
