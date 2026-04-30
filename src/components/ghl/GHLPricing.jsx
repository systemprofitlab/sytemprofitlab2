import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GHL_SAAS_PRO_URL, GHL_TRIAL_URL } from "@/lib/links";
import { Check, Zap } from "lucide-react";

const PLANS = [
  {
    name: "Starter",
    price: 97,
    desc: "Perfect for local businesses and solopreneurs.",
    href: GHL_TRIAL_URL,
    features: [
      "1 Business Account",
      "Unlimited Contacts & Users",
      "CRM & Pipeline Management",
      "Two-Way SMS & Email",
      "Funnel & Landing Page Builder",
      "Appointment Scheduling",
      "Website Chat Widget",
      "Reputation Management",
    ],
  },
  {
    name: "Unlimited",
    price: 297,
    desc: "The all-in-one platform for growing agencies.",
    highlight: true,
    badge: "Most Popular",
    href: GHL_TRIAL_URL,
    features: [
      "Everything in Starter",
      "Unlimited Sub-Accounts",
      "White-Label Mobile App",
      "AI Conversation Bot",
      "Memberships & Courses",
      "Social Media Planner",
      "Advanced Reporting",
      "API Access & Webhooks",
    ],
  },
  {
    name: "SaaS Pro",
    price: 497,
    desc: "White-label and resell HighLevel as your own SaaS.",
    href: GHL_SAAS_PRO_URL,
    features: [
      "Everything in Unlimited",
      "White-Label SaaS Mode",
      "Automated Sub-Account Onboarding",
      "Rebilling for Email/SMS/AI",
      "Priority Support",
      "Dedicated Onboarding Call",
      "Custom Domain per Account",
      "Agency SaaS Configurator",
    ],
  },
];

export default function GHLPricing() {
  return (
    <section id="pricing" className="bg-card/20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <motion.div
          className="mx-auto mb-16 max-w-2xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-ghl-cyan">
            Simple pricing
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground lg:text-5xl">
            One platform. Every tool.
            <br />
            No surprises.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            All plans include a 14-day free trial.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-3">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              className={`relative flex flex-col gap-6 rounded-2xl border p-7 ${
                plan.highlight
                  ? "border-ghl-cyan bg-ghl-cyan/5 ghl-glow"
                  : "border-border/60 bg-card"
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1 rounded-full bg-ghl-cyan px-4 py-1 text-xs font-bold text-background">
                    <Zap className="h-3 w-3" fill="currentColor" /> {plan.badge}
                  </span>
                </div>
              )}

              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  {plan.name}
                </p>
                <div className="mt-2 flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-foreground">
                    ${plan.price}
                  </span>
                  <span className="mb-1 text-muted-foreground">/mo</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{plan.desc}</p>
              </div>

              <Button
                asChild
                className={`h-12 w-full rounded-lg text-sm font-semibold ${
                  plan.highlight
                    ? "bg-ghl-cyan text-background hover:bg-ghl-cyan/90"
                    : "border border-border bg-secondary text-foreground hover:bg-secondary/80"
                }`}
              >
                <a href={plan.href} target="_blank" rel="noopener noreferrer">
                  Start Free Trial
                </a>
              </Button>

              <ul className="space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-ghl-cyan" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
