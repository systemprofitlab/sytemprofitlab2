import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GHL_TRIAL_URL } from "@/lib/links";
import { ArrowRight, Zap } from "lucide-react";

export default function GHLCTA() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, hsl(186 100% 42% / 0.1) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 text-center lg:px-10">
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-ghl-cyan/30 bg-ghl-cyan/10 px-4 py-1.5">
            <Zap className="h-3.5 w-3.5 text-ghl-cyan" fill="currentColor" />
            <span className="text-xs font-semibold text-ghl-cyan">
              Start with the official trial
            </span>
          </div>

          <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-foreground lg:text-6xl">
            Ready to take your
            <br />
            <span className="text-ghl-cyan">agency to the next level?</span>
          </h2>

          <p className="mx-auto max-w-xl text-lg leading-relaxed text-muted-foreground">
            Use HighLevel to capture more leads, close more deals, and automate
            your growth engine.
          </p>

          <Button
            asChild
            size="lg"
            className="h-14 rounded-lg bg-ghl-cyan px-10 text-base font-bold text-background hover:bg-ghl-cyan/90"
          >
            <a href={GHL_TRIAL_URL} target="_blank" rel="noopener noreferrer">
              Start Your 14-Day Free Trial
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>

          <p className="text-sm text-muted-foreground">
            Setup in minutes. Cancel anytime. Full platform access during trial.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
