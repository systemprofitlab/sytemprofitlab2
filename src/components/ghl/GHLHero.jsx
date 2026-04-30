import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GHL_TRIAL_URL } from "@/lib/links";
import { ArrowRight, Star, Zap } from "lucide-react";

const DASHBOARD_IMG =
  "https://media.base44.com/images/public/69f3b248c4cccb36854c1c70/c17d6efac_generated_image.png";

export default function GHLHero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/4 top-1/4 h-[600px] w-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, hsl(186 100% 42% / 0.08) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 py-20 lg:px-10">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          <motion.div
            className="space-y-7 lg:w-1/2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-ghl-cyan/30 bg-ghl-cyan/10 px-4 py-1.5">
              <Zap className="h-3.5 w-3.5 text-ghl-cyan" fill="currentColor" />
              <span className="text-xs font-semibold tracking-wide text-ghl-cyan">
                Power up your business with AI
              </span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              The AI-powered
              <br />
              <span className="text-ghl-cyan">business operating</span>
              <br />
              system
            </h1>

            <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
              Capture, nurture, and close new leads into bookings, sales,
              reviews, and repeat customers under one roof.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-14 rounded-lg bg-ghl-cyan px-8 text-base font-bold text-background hover:bg-ghl-cyan/90"
              >
                <a href={GHL_TRIAL_URL} target="_blank" rel="noopener noreferrer">
                  Start 14-Day Free Trial
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 rounded-lg border-border px-8 text-base text-foreground hover:bg-secondary"
                onClick={() =>
                  document
                    .querySelector("#features")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                See Features
              </Button>
            </div>

            <div className="flex items-center gap-4 pt-1">
              <div className="flex -space-x-2">
                {["#4F46E5", "#0EA5E9", "#10B981", "#F59E0B", "#EF4444"].map(
                  (c) => (
                    <div
                      key={c}
                      className="h-8 w-8 rounded-full border-2 border-background"
                      style={{ background: c }}
                    />
                  )
                )}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 text-yellow-400"
                      fill="#facc15"
                    />
                  ))}
                  <span className="ml-1 text-sm font-semibold text-foreground">
                    4.9/5
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Trusted by growing businesses worldwide
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="relative overflow-hidden rounded-2xl border border-border/50 ghl-glow">
              <img
                src={DASHBOARD_IMG}
                alt="GoHighLevel dashboard showing CRM pipeline and automation"
                className="h-full w-full object-cover"
                loading="eager"
              />
              <div className="absolute left-4 top-4 rounded-lg border border-border bg-card/90 px-3 py-2 backdrop-blur">
                <p className="text-xs text-muted-foreground">Active Leads</p>
                <p className="text-xl font-bold text-ghl-cyan">+2,847</p>
              </div>
              <div className="absolute bottom-4 right-4 rounded-lg border border-border bg-card/90 px-3 py-2 backdrop-blur">
                <p className="text-xs text-muted-foreground">Monthly Revenue</p>
                <p className="text-xl font-bold text-foreground">$48,200</p>
                <p className="text-xs font-semibold text-green-400">
                  Up 32% vs last month
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
