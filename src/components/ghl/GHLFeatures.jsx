import { motion } from "framer-motion";
import {
  BarChart2,
  Bot,
  Calendar,
  CreditCard,
  Globe,
  Layers,
  Mail,
  Megaphone,
  MessageSquare,
  Phone,
  Star,
  Users,
} from "lucide-react";

const FEATURES = [
  { icon: Bot, title: "AI-Powered Automation", desc: "Let AI handle lead follow-up, appointment booking, and nurture sequences 24/7." },
  { icon: MessageSquare, title: "Unified Inbox", desc: "Manage SMS, email, social DMs, Google Business, and live chat from a single view." },
  { icon: Phone, title: "AI Voice Agents", desc: "Deploy voice agents that call, qualify, and book leads automatically." },
  { icon: Calendar, title: "Smart Scheduling", desc: "Two-way calendar sync, round-robin routing, and reminders that reduce no-shows." },
  { icon: Layers, title: "CRM & Pipelines", desc: "Visualize every deal with pipeline stages, automated moves, and contact history." },
  { icon: Globe, title: "Website & Funnel Builder", desc: "Build landing pages, websites, surveys, and forms without a developer." },
  { icon: Mail, title: "Email & SMS Marketing", desc: "Run campaigns and drip sequences delivered at the right moment." },
  { icon: Star, title: "Reputation Management", desc: "Auto-request reviews and monitor Google and Facebook feedback." },
  { icon: CreditCard, title: "Payments & Invoicing", desc: "Send estimates, collect payments, and set up recurring billing." },
  { icon: Users, title: "Memberships & Courses", desc: "Sell courses and membership sites with hosting and drip content." },
  { icon: Megaphone, title: "Social Planner", desc: "Schedule and publish social content from one place." },
  { icon: BarChart2, title: "Analytics & Reporting", desc: "Track attribution, ad spend ROI, and pipeline performance." },
];

export default function GHLFeatures() {
  return (
    <section id="features" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <motion.div
          className="mx-auto mb-16 max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-ghl-cyan">
            Everything in one place
          </p>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-foreground lg:text-5xl">
            Replace 10+ tools with one platform
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Stop paying for a dozen disconnected subscriptions. HighLevel gives
            your business the tools it needs to grow in one integrated platform.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              className="group rounded-xl border border-border/60 bg-card p-6 transition-all duration-300 hover:border-ghl-cyan/40 hover:bg-ghl-cyan/5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              viewport={{ once: true }}
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-ghl-cyan/10 transition-colors group-hover:bg-ghl-cyan/20">
                <f.icon className="h-5 w-5 text-ghl-cyan" />
              </div>
              <h3 className="mb-2 font-bold text-foreground">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
