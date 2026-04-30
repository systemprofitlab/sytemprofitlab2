import { useState } from "react";
import { Button } from "@/components/ui/button";
import { GHL_TRIAL_URL } from "@/lib/links";
import { Menu, X, Zap } from "lucide-react";

const NAV = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Compare", href: "#benefits" },
];

export default function GHLNavbar() {
  const [open, setOpen] = useState(false);

  const scroll = (href) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-10">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-ghl-cyan">
            <Zap className="h-4 w-4 text-background" fill="currentColor" />
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground">
            System Profit Lab
          </span>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <button
              key={n.label}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => scroll(n.href)}
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button
            asChild
            className="bg-ghl-cyan px-5 text-sm font-semibold text-background hover:bg-ghl-cyan/90"
          >
            <a href={GHL_TRIAL_URL} target="_blank" rel="noopener noreferrer">
              Start 14-Day Trial
            </a>
          </Button>
        </div>

        <button
          className="p-2 text-muted-foreground md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="space-y-3 border-b border-border bg-background px-5 pb-5 pt-2 md:hidden">
          {NAV.map((n) => (
            <button
              key={n.label}
              className="block w-full py-2 text-left text-base text-muted-foreground hover:text-foreground"
              onClick={() => scroll(n.href)}
            >
              {n.label}
            </button>
          ))}
          <Button asChild className="h-11 w-full bg-ghl-cyan font-semibold text-background hover:bg-ghl-cyan/90">
            <a href={GHL_TRIAL_URL} target="_blank" rel="noopener noreferrer">
              Start 14-Day Free Trial
            </a>
          </Button>
        </div>
      )}
    </header>
  );
}
